////////////////////////////////////////////////////////////////////////////////
//
//  YOUR QUILL
//
////////////////////////////////////////////////////////////////////////////////

#pragma once

#include <yq/mithril/preamble.hpp>
#include <yq/mithril/web/WebContext.hpp>
#include <yq/text/vsplit.hpp>

namespace yq::mithril {
    template <typename T>
    struct WebSearcher {
        WebContext&         ctx;
        std::vector<T>      data;
        bool                first  = true;
        
        WebSearcher(WebContext& c) : ctx(c) {}
    };

/*
    template <typename T, typename LookupFN, typename AllFN, typename EraseFN>
    void filter(WebSearcher<T>& ws, std::string_view k, LookupFN lookup, and_k, EraseFN erase)
    {
        std::string s   = ws.ctx.find_query(k);
        if(s.empty())
            return;
            
        using result_t = decltype(lookup(k));
        
        struct op_t {
            result_t    value;
            char        op  = '';
        };
        
        std::vector<op_t>   ops;
        vsplit(s, ',', [&](std::string_view v){
            if(v.empty())
                return ;

            std::string_view vv = v;
            op_t        op;
            if(is_punct(v[0])){
                op.op   = v[0];
                vv      = v.substr(1);
            }
            
            op.value    = lookup(vv);
            if(!op.value)
                return;
            ops.push_back(op);
        });    
        
            bool    invert  = false;
            if(v[0] == '-'){
                vv  = v.substr(1);
                invert  = true;
            }
            auto x = lookup(vv);
            if(invert){
                std::erase_if(ws.data, [x,erase](T y) -> bool {
                    return !erase(x,y);
                });
            } else {
                std::erase_if(ws.data, [x,erase](T y) -> bool {
                    return erase(x,y);
                });
            }
        });
    }
    */
        
    template <typename T, typename LookupFN, typename AllFN, typename EraseFN>
    bool search(WebSearcher<T>& ws, std::string_view k, LookupFN lookup, AllFN all, EraseFN erase)
    {
        std::string s   = ws.ctx.find_query(k);
        if(s.empty())
            return false;
            
        auto   x   = lookup(s);
        if(x){
            if(ws.first && ws.data.empty()){
                ws.data     = all(x);
            } else {
                std::erase_if(ws.data, [x,erase](T y) -> bool {
                    return erase(x,y);
                });
            }
        } else
            ws.data.clear();
        ws.first    = false;
        return true;
    }
    
    template <typename T, typename LookupFN, typename AllFN, typename EraseFN>
    bool search(WebSearcher<T>& ws, std::initializer_list<std::string_view> k, LookupFN lookup, AllFN all, EraseFN erase)
    {
        std::string s   = ws.ctx.find_query(k);
        if(s.empty())
            return false;
            
        auto   x   = lookup(s);
        if(x){
            if(ws.first && ws.data.empty()){
                ws.data     = all(x);
            } else {
                std::erase_if(ws.data, [x,erase](T y) -> bool {
                    return erase(x,y);
                });
            }
        } else
            ws.data.clear();
        ws.first    = false;
        return true;
    }
}
