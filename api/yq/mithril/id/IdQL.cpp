////////////////////////////////////////////////////////////////////////////////
//
//  YOUR QUILL
//
////////////////////////////////////////////////////////////////////////////////

#include "IdQL.hpp"
#include <cstring>
#include <yq/core/ErrorDB.hpp>
#include <yq/container/Stack.hpp>
#include <yq/errors.hpp>
#include <yq/mithril/logging.hpp>

namespace yq::mithril::idQL {

    Token   parse_token(std::string_view sv) 
    {
        if(sv.empty())
            return { {}, TokenType::NONE };
            
        bool    quote = false;
        switch(sv[0]){
        case '(':
            return { sv.substr(0,1), TokenType::OPEN };
        case ')':
            return { sv.substr(0,1), TokenType::CLOSE };
        case '^':
            return { sv.substr(0,1), TokenType::XOR, 2 };
        case '&':
        case '+':
            return { sv.substr(0,1), TokenType::AND, 2 };
        case '-':
        case '!':
            return { sv.substr(0,1), TokenType::NOT, 3 };
        case '|':
            return { sv.substr(0,1), TokenType::OR, 1 };
        case '"':
            quote = true;
            break;
        default:
            break;
        }
        
        uint64_t n=1;
        for(;n<sv.size();++n){
            if(quote){
                if(sv[n] == '"')
                    return { sv.substr(1, n-2), TokenType::ARG };
            } else if(strchr("()^&+-!|", sv[n])){
                return { sv.substr(0,n), TokenType::ARG };
            }
        }
        
        return { sv, TokenType::ARG };
    }
    
    std::error_code compile(std::vector<Instruction>&result, std::string_view sv, IdLookupFN fnLookup)
    {
        std::vector<Token>  tokens;
        
        if(!fnLookup){
            mithrilError << "IDQL Compile w/o lookup function provided";
            return create_error<"No lookup function provided">();
        }
        
        if(!sv.empty()){
            for(uint64_t n = 0;n<sv.size();){
                Token pp = parse_token(sv.substr(n));
                if((pp.type == TokenType::NONE) || (pp.arg.empty()))
                    break;
                n += pp.arg.size();
                tokens.push_back(pp);
            }
        }
        
        if(tokens.empty())
            return errors::none();
        
        Stack<Token>  pending;
        
        /*
    
    std::error_code     Compiler::pop()
    {
        if(m_pending.empty())
            return errors::empty_stack();
            
        SymData     sym = m_pending.pop();
        switch(sym.category){
        case SymCategory::Operator:
            return pop_operator(sym);
        case SymCategory::Text:
            switch(sym.kind){
            case SymKind::Constructor:
                return pop_constructor(sym);
            case SymKind::Function:
                return pop_function(sym);
            default:
                break;
            }
            break;
        case SymCategory::Special:
            switch(sym.kind){
            case SymKind::Assign:
                return pop_assignment(sym);
            case SymKind::Duplicate:
                return pop_duplicate(sym);
            default:
                break;
            }
            break;
        default:
            break;
        }
        return create_error<"bad user expression (unrecognized popped symbol)">();
    }
        */
        
        auto pop = [&]{
            if(pending.empty())
                throw (std::error_code) create_error<"stack crash in idQL compilaltion">();
            Token sym = pending.pop();
            switch(sym.type){
            case TokenType::OPEN:
                break;
            case TokenType::NOT:
                result.push_back({.op = OpCode::NOT});
                break;
            case TokenType::AND:
                result.push_back({.op = OpCode::AND});
                break;
            case TokenType::XOR:
                result.push_back({.op = OpCode::XOR});
                break;
            case TokenType::OR:
                result.push_back({.op = OpCode::OR});
                break;
            default:
                throw (std::error_code) create_error<"Unexpected symbol on the pending stack!">();
            };
        };
        
        auto add = [&](Token t){
            switch(t.type){
            case TokenType::NONE:
                break;
            case TokenType::ARG: 
                {
                    Instruction ins;
                    ins.op  = OpCode::EVAL;
                    ins.arg = fnLookup(t.arg);
                    
                    if(!ins.arg)
                        throw (std::error_code) create_error<"Argument lookup failed!">();
                    
                    result.push_back(ins);
                }
                break;
            case TokenType::OPEN:
                pending << t;
                break;
            case TokenType::CLOSE:
                if(pending.empty())
                    throw (std::error_code) create_error<"Close/open mismatch">();
                    
                while(!pending.empty()){
                    auto& top = pending.top();
                    if(top.type == TokenType::OPEN){
                        pop();
                        break;
                    }
                    
                    pop();
                }
                break;
            case TokenType::AND:
            case TokenType::OR:
            case TokenType::NOT:
            case TokenType::XOR:
                while(!pending.empty()){
                    const Token& top    = pending.top();
                    if(top.type == TokenType::OPEN)
                        break;
                    if(((uint8_t) top.type & 16) && (top.pri < t.pri))
                        break;
                    pop();
                }
                pending << t;
                break;
            default:
                break;
            }
        };
        
        try {
            add({ "(", TokenType::OPEN });
            for(const auto& t : tokens)
                add(t);
            add({ ")", TokenType::CLOSE });
        }
        catch(const std::error_code& ec)
        {
            mithrilDebug << "IDQL Compile (" << sv << "): " << ec.message();
            return ec;
        }
        
        if(!pending.empty())
            return create_error<"Open/close mismatch">();
        return {};
    }
    
    boolean_x   evaluate(const std::vector<Instruction>& instructions, IdTestFN fn )
    {
        if(!fn)
            return unexpected<"Bad function handler!">();
        if(instructions.empty())
            return unexpected<"No instructions!">();
            
        Stack<bool> bstack;

        bool    a, b;

        for(const auto& ins : instructions){
            switch(ins.op){
            case OpCode::EVAL:
                bstack << fn(ins.arg);
                break;
            case OpCode::NOT:
                if(bstack.empty())
                    return unexpected<"Empty stack!">();
                bstack << !bstack.pop();
                break;
            case OpCode::AND:
                if(bstack.size() < 2)
                    return unexpected<"Empty stack!">();
                a = bstack.pop();
                b = bstack.pop();
                bstack << (a && b);
                break;
            case OpCode::OR:
                if(bstack.size() < 2)
                    return unexpected<"Empty stack!">();
                a = bstack.pop();
                b = bstack.pop();
                bstack << (a || b);
                break;
            case OpCode::XOR:
                if(bstack.size() < 2)
                    return unexpected<"Empty stack!">();
                a = bstack.pop();
                b = bstack.pop();
                bstack << (a ^ b);
                break;
            default:
                break;
            }
        }
        if(bstack.size() != 1)
            return unexpected<"Bad stack size, should have one item remaining....">();
        return bstack.pop();
    }

    Expression::Expression() = default;
    Expression::~Expression() = default;

    Expression::Expression(std::string_view sv, IdLookupFN fn)
    {
        good    = compile(instructions, sv, std::move(fn)) == std::error_code();
    }

    boolean_x   Expression::test(IdTestFN fn) const
    {
        return evaluate(instructions, std::move(fn));
    }
}
