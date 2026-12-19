################################################################################
##
##  YOUR QUILL
##
################################################################################

project(yq_mithril)

add_library(${PROJECT_NAME} SHARED
    directories.cpp

	atom/atom.cpp
    
    attribute/attribute.cpp
    
    auth/Authentication.cpp
    auth/AutoAccept.cpp
    auth/AutoReject.cpp
    auth/Simple.cpp
    
    bit/Context.cpp
    bit/Copyright.cpp
    bit/Policy.cpp
    
    book/book.cpp

    category/category.cpp

    character/character.cpp

    class/class.cpp
    
    db/DBUtils.cpp
    
    directory/directory.cpp

    document/document.cpp
    
    doodle/Doodle.cpp
    doodle/DoodleArg.cpp
    doodle/DoodleCDB.cpp
    doodle/DoodleHtml.cpp
    doodle/DoodleJson.cpp
    doodle/DoodlePost.cpp
    doodle/DoodleProvider.cpp
    doodle/DoodleSearch.cpp
    
    entity/entity.cpp
    
    enum/enums.cpp
    
    event/event.cpp
    
    field/field.cpp
    
    file/FileSpec.cpp
    
    folder/folder.cpp
    
    fragment/fragment.cpp
    
    game/game.cpp

    graphviz/graphviz.cpp
    
    group/group.cpp
    
    html/Html.cpp
    html/Post.cpp
    html/XEntry.cpp

    id/id.cpp
    id/id_auto.cpp
    
    image/Image.cpp
    image/ImageArg.cpp
    image/ImageCDB.cpp
    image/ImageHtml.cpp
    image/ImageJson.cpp
    image/ImagePost.cpp
    image/ImageProvider.cpp
    image/ImageSearch.cpp
    
    io/StdObject.cpp
    
    ipc/DirWatcher.cpp
    ipc/ipcSocket.cpp
    
    leaf/Leaf.cpp
    leaf/LeafArg.cpp
    leaf/LeafCDB.cpp
    leaf/LeafData.cpp
    leaf/LeafFile.cpp
    leaf/LeafHtml.cpp
    leaf/LeafJson.cpp
    leaf/LeafPost.cpp
    leaf/LeafProvider.cpp
    leaf/LeafSearch.cpp
    #leaf/LeafUpdate.cpp
    
    meta/Meta.cpp
    meta/MetaArgArg.cpp
    meta/MetaCDB.cpp
    meta/MetaHtml.cpp
    meta/MetaMethodArg.cpp
    meta/MetaObjectArg.cpp
    meta/MetaOperatorArg.cpp
    meta/MetaPropertyArg.cpp
    meta/MetaTypeArg.cpp
    
    novel/novel.cpp
    
    notify/notify.cpp
    
    organization/organization.cpp
    
    place/place.cpp
    
    quill/QuillData.cpp
    quill/QuillFile.cpp
    
    root/Root.cpp
    root/RootArg.cpp
    root/RootCDB.cpp
    root/RootHtml.cpp
    root/RootJson.cpp
    root/RootPost.cpp
    root/RootProvider.cpp
    root/RootSearch.cpp
    
    rule/Action.cpp
    rule/Constraint.cpp
    rule/Rule.cpp
    rule/Trigger.cpp
    
    style/Style.cpp
    style/StyleArg.cpp
    style/StyleCDB.cpp
    style/StyleData.cpp
    style/StyleFile.cpp
    style/StyleHtml.cpp
    style/StyleJson.cpp
    style/StylePost.cpp
    style/StyleProvider.cpp
    style/StyleSearch.cpp
    
    tag/Tag.cpp
    tag/TagArg.cpp
    tag/TagCDB.cpp
    tag/TagData.cpp
    tag/TagFile.cpp
    tag/TagHtml.cpp
    tag/TagJson.cpp
    tag/TagPost.cpp
    tag/TagProvider.cpp
    tag/TagSearch.cpp
    
    thing/Thing.cpp
    thing/ThingArg.cpp
    thing/ThingCDB.cpp
    thing/ThingHtml.cpp
    thing/ThingJson.cpp
    thing/ThingPost.cpp
    thing/ThingProvider.cpp
    thing/ThingSearch.cpp
    
    user/User.cpp
    user/UserArg.cpp
    user/UserCDB.cpp
    user/UserData.cpp
    user/UserFile.cpp
    user/UserHtml.cpp
    user/UserJson.cpp
    user/UserPost.cpp
    user/UserProvider.cpp
    user/UserSearch.cpp
    
    util/Markdown.cpp
    
    value/Value.cpp
    value/ValueArg.cpp
    value/ValueCDB.cpp
    value/ValueData.cpp
    value/ValueFile.cpp
    value/ValueHtml.cpp
    value/ValueJson.cpp
    value/ValuePost.cpp
    value/ValueProvider.cpp
    value/ValueSearch.cpp
    
    web/PageTemplate.cpp
    web/Template.cpp
    web/TypedBytes.cpp
    web/VarTemplate.cpp
    web/WebAdapters.cpp
    web/WebAutoClose.cpp
    web/WebContext.cpp
    web/WebHtml.cpp
    web/WebImage.cpp
    web/WebPage.cpp
    web/WebRedirect.cpp
    web/WebRepo.cpp
    web/WebTemplate.cpp
    web/WebVariable.cpp
    web/web_unity.cpp
    
    wksp/CacheQuery.cpp
    wksp/CacheStatement.cpp
    wksp/Workspace.cpp

    #all_meta.cpp
)

target_link_libraries(${PROJECT_NAME}
    PUBLIC
        yq_core
        yq_keyv
        yq_net
        yq_process
        yq_sql
        yq_xml
        
    PRIVATE
        yq_asio
        #${ImageMagick_LIBRARIES}
)

target_include_directories(${PROJECT_NAME}
    PUBLIC
        ${YQUILL_API_DIR}
    #PRIVATE
        #${ImageMagick_INCLUDE_DIRS}
)

target_compile_definitions(${PROJECT_NAME}
    PRIVATE
        -DDEV_BUILD=1
        "-DYQ_BUILD_ROOT=\"${YQ_UNIVERSE_BUILD_ROOT}\"" 
        "-DYQ_SHARE_DIRS=\"${YQ_UNIVERSE_SHARE_DIR}\"" 
)

LinkTest(${PROJECT_NAME})

