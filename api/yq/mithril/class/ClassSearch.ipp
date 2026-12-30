////////////////////////////////////////////////////////////////////////////////
//
//  YOUR QUILL
//
////////////////////////////////////////////////////////////////////////////////

#include <yq/mithril/atom/Atom.hpp>
#include <yq/mithril/atom/AtomArg.hpp>
#include <yq/mithril/atom/AtomCDB.hpp>
#include <yq/mithril/category/Category.hpp>
#include <yq/mithril/category/CategoryArg.hpp>
#include <yq/mithril/category/CategoryCDB.hpp>
#include <yq/mithril/class/ClassSearch.hpp>
#include <yq/mithril/class/ClassCDB.hpp>
#include <yq/mithril/web/WebSearcher.hpp>

namespace yq::mithril {
    bool            search(WebSearcher<Class>&ws, atom_k)
    {
        return search(ws, "atom",
            [](std::string_view s) -> Atom
            {
                return arg::atom(s);
            },
            [](Atom a) -> auto
            {
                return cdb::classes(a);
            },
            [](Atom a, Class c) -> bool
            {
                return !cdb::is(a, c);
            }
        );
    }

    bool            search(WebSearcher<Class>&ws, category_k)
    {
        return search(ws, "category",
            [](std::string_view s) -> Category
            {
                return arg::category(s);
            },
            [](Category d) -> auto
            {
                return cdb::classes(d);
            },
            [](Category d, Class a) -> bool
            {
                return cdb::category(a) != d;
            }
        );
    }
    
    ClassVector     search(WebContext&ctx, class_k)
    {
        WebSearcher<Class>   ws(ctx);
        search(ws, ATOM);
        search(ws, CATEGORY);
        if(ws.first && ws.data.empty())
            ws.data  = cdb::all_classes(Sorted::YES);
        return ws.data;
    }
}
