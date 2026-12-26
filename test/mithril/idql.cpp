////////////////////////////////////////////////////////////////////////////////
//
//  YOUR QUILL
//
////////////////////////////////////////////////////////////////////////////////

#include <boost/ut.hpp>

#include <yq/core/Logging.hpp>
#include <yq/mithril/id/IdQL.hpp>
#include <yq/text/parse.hpp>

namespace ut = boost::ut;
using namespace ut;
using namespace yq;
using namespace yq::mithril;
using namespace yq::mithril::idQL;

yq::mithril::id_t simpleLookup(std::string_view v)
{
    auto ix = to_uint64(v);
    if(!ix)
        return 0;
    return *ix;
}

struct ESet {
    std::set<uint64_t>  values;
    
    bool operator()(uint64_t i) const
    {
        return values.contains(i);
    }
    
    ESet& set(std::initializer_list<uint64_t> newValues) 
    {
        values.clear();
        for(uint64_t n : newValues)
            values.insert(n);
        return *this;
    }
};

static const char* szSample   = "1&2&3";

int main(){
    
    log_to_std_output();

    "basic_token"_test = [&]{
        Token t = parse_token(szSample);
        expect(t.type == TokenType::ARG);
        expect(t.arg  == "1");
    }; 
    
    "compile"_test   = [&]{
        Expression  x(szSample, simpleLookup);
        expect(x.good == true);
    };
    
    "and"_test   = []{
        Expression  x(szSample, simpleLookup);
        expect(x.good == true);
        
        ESet            data;
        
        IdTestFN    fn  = [&](uint64_t i) -> bool { return data(i); };
        
        data.set({ 1, 2, 3, 4 });
        
        auto r = x.test(fn);
        expect(true == (bool) r);
        expect(x.test(fn).value() == true);
        
        data.set({ 1, 2,  4 });
        
        r = x.test(fn);
        expect(true == (bool) r);
        expect(x.test(fn).value() == false);
    };
    

    return ut::cfg<>.run();
};
