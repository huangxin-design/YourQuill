################################################################################
##
##  YOUR QUILL
##
################################################################################


macro(mithril_test name)
    add_executable(test_${name} ${name}.cpp)
    target_link_libraries(test_${name} PRIVATE yq_mithril BoostUT)
    add_test(NAME ${name} COMMAND test_${name} ${ARGN})
endmacro()

mithril_test(graphviz_builder)
mithril_test(idql)
