////////////////////////////////////////////////////////////////////////////////
//
//  YOUR QUILL
//
////////////////////////////////////////////////////////////////////////////////

#include <boost/ut.hpp>
#include <rapidxml.hpp>
#include <yq/container/ByteArray.hpp>
#include <yq/file/FileUtils.hpp>
#include <yq/mithril/graphviz/Graphviz.hpp>
#include <yq/mithril/graphviz/GraphvizBuilder.hpp>
#include <yq/mithril/graphviz/GraphvizCDB.hpp>
#include <yq/mithril/wksp/Workspace.hpp>
#include <yq/sql/SqlLite.hpp>
#include <yq/sql/SqlStatement.hpp>
#include <yq/core/Logging.hpp>

namespace ut = boost::ut;
using namespace ut;
using namespace yq;
using namespace yq::mithril;

std::string     dot_empty()
{
    Graphviz::Builder   gb("test");
    return gb.make_dot();
}

std::string     dot_ab()
{
    Graphviz::Builder gb("test");
    
    gb.node("a");
    gb.node("b");
    gb.edge("a", "b");
    return gb.make_dot();
}


ut::suite tests = []{
    "Build Empty"_test = []{
        std::string text    = dot_empty();
        expect(R"|(digraph test{
    bgcolor="#FFFFFF00";
}
)|" == text);
    };
    
    "Build AB"_test = []{
        std::string text    = dot_ab();
        expect(R"|(digraph test{
    bgcolor="#FFFFFF00";
    a [ shape=none, label=<<TABLE BORDER="0" CELLBORDER="1" CELLSPACING="0" CELLPAdding="2"><TR><TD></TD></TR></TABLE>>];
    b [ shape=none, label=<<TABLE BORDER="0" CELLBORDER="1" CELLSPACING="0" CELLPAdding="2"><TR><TD></TD></TR></TABLE>>];
    a -> b;
}
)|" == text);
    };
    
    "AB SVG"_test = []{
        std::string svg = Graphviz::dot2svg(dot_ab());
        // Graphviz releases differ in the generator comment and exact edge coordinates.
        rapidxml::xml_document<char> doc;
        doc.parse<0>(svg.data());
        auto root = doc.first_node("svg");
        expect(root != nullptr) << fatal;
        auto graph = root->first_node("g");
        expect(graph && graph->first_node("title")) << fatal;
        expect(graph->first_node("title")->value() == "test");

        bool a = false, b = false, edge = false;
        for(auto g = graph->first_node("g"); g; g = g->next_sibling("g")){
            auto type = g->first_attribute("class");
            auto title = g->first_node("title");
            if(!type || !title)
                continue;
            if(type->value() == "node" && g->first_node("polygon")){
                a |= title->value() == "a";
                b |= title->value() == "b";
            }
            if(type->value() == "edge" && title->value() == "a->b")
                edge = g->first_node("path") && g->first_node("polygon");
        }
        expect(a && b && edge);
    };

    "Graphviz cache round trip"_test = []{
        auto& db = wksp::db();
        expect(db.open(":memory:")) << fatal;
        expect(SqlStatement::exec(db, file_string(YQ_GRAPHVIZ_SQL))) << fatal;

        const auto dot = dot_ab();
        const auto html = Graphviz::dot2html(dot);
        const auto svg = Graphviz::dot2svg(dot);
        const auto g = cdb::db_graphviz(dot, "test");
        expect(g.valid()) << fatal;
        expect(cdb::all_graphvizs_count() == 1u);
        expect(cdb::exists(g));
        expect(cdb::graphviz(g.id) == g);
        expect(!cdb::graphviz(g.id + 1).valid());
        expect(cdb::name(g) == "test");

        expect(cdb::dot_text(g) == dot);
        expect(cdb::dot_size(g) == dot.size());
        expect(cdb::dot_bytes(g).as_view() == dot);
        expect(cdb::html_text(g) == html);
        expect(cdb::html_size(g) == html.size());
        expect(cdb::html_bytes(g).as_view() == html);
        expect(cdb::svg_text(g) == svg);
        expect(cdb::svg_size(g) == svg.size());
        expect(cdb::svg_bytes(g).as_view() == svg);
    };
    
};

int main(){
    log_to_std_output();
    return ut::cfg<>.run();
};
