var attrTable  = document.getElementById("AttributeTable");

// If present... table of iamges...
var images  = document.getElementById("images");

// If present, a generic image
var image   = document.getElementById("image");

// If present... a bio image
var bioImg  = document.getElementById("bioImage");

// If present... a flag image
var flagImg = document.getElementById("flagImage");

var apiUrl  = null;

var pageData    = null;

const params    = new URLSearchParams(window.location.search);
const ID        = params.get('id');

var classList   = [];

function run(api, parse, done = emptyLambda ){
    apiUrl  = api;
    
    fetch(pathRewrite(window.location, api))
        .then((response) => response.json())
        .then((data) => 
        {
            pageData    = parse(data);
            
            let title = document.getElementById("title");
            if(title != null){
                title.innerText         = pageData.title();
            }
            document.title          = pageData.title();
            done(pageData);
        }
    );
    
}

function keyValue(table, key, value, id=null) {
    let tr = document.createElement('tr');
    let th = document.createElement('th');
    th.setAttribute('align', 'left');
    th.innerText = key;
    tr.appendChild(th);
    let td = document.createElement('td');
    if(id != null)
        td.setAttribute("id", id);
    
    td.innerText = value;
    tr.appendChild(td);
    table.appendChild(tr);
}

function atomHeader(data, done=emptyLambda) {
    let ah  = document.getElementById("AtomHeader");
    if(ah == null)
        return;
    ah.innerHtml = '';  // clear
    keyValue(ah, 'ID', ID);
    keyValue(ah, 'Key', data.key);
    keyValue(ah, 'Brief', data.brief());
    keyValue(ah, 'Classes', '', 'AtomClasses');

    let url = pathRewrite(window.location, "/api/classes", "atom=" + ID);
    fetch(url)
        .then((response) => response.json())
        .then((data) =>  {
            let x = document.getElementById('AtomClasses');
            x.innerHtml = '';
            
            classList = toClasses(data.classes);

            let a = document.createElement('a');
            a.setAttribute('href', pathRewrite(window.location, '/atom', "id="+ID));
            a.innerText = '(Atom)';
            x.appendChild(a);

            let f = true;
            for(const n in classList){
                x.appendChild(document.createTextNode(", "));
                
                let u = null;
                k   = classList[n].key;
                
                if(k == 'Book')
                    u = '/book';
                if(k == "Character")
                    u = '/character';
                if(k == 'Entity')
                    u = '/entity';
                if(k == 'Event')
                    u = '/event';
                if(k == 'Game')
                    u = '/game';
                if(k == 'Group')
                    u = '/group';
                if(k == 'Organization')
                    u = '/organization';
                if(k == 'Place')
                    u = '/Place';

                console.log(k);
                if(u != null){
                    a = document.createElement('a');
                    a.setAttribute('href', pathRewrite(window.location, u, "id="+ID));
                    a.innerText = classList[n].title();
                    x.appendChild(a);
                } else {
                    var s = document.createElement('span');
                    s.innerText = classList[n].title();
                    x.appendChild(document.createTextNode(classList[n].title()));
                }
            }
        }
    );
}

function atomAttributes(done = renderAttributes){
    if(ID == null)
        return;
    let url = pathRewrite(window.location, "/api/attributes", "atom=" + ID);
    fetch(url)
        .then((response) => response.json())
        .then((data) =>  {
            done(data.attributes);
        }
    );
}

function renderAttributes(attrList){
    if(attrTable == null)
        return;
    attrTable.innerHtml = '';

    for( const n in attrList){
        keyValue(attrTable, attrList[n].key, attrList[n].value);
    }
}


function atomContext(done = emptyLambda){
    let ctx     = document.getElementById("AtomContext");
    if(ctx == null)
        return;

    if(ID == null){
        ctx.innerText = "No ID<";
        return;
    }
    console.log(pageData);
    if(pageData.data.leaf){
        ctx.innerText = "loading....";
        let url = pathRewrite(window.location, "/api/leaf/data", "leaf=" + pageData.data.leaf);
        console.log(url);
        fetch(url)
            .then((response) => response.json())
            .then((data) =>  {
                console.log(data);
                writeAtomContext(data.context);
            }
        );
    } else {
        ctx.innerText = "Not something with context";
    }
    
}

function writeAtomContext(contextList) {
    let ctx     = document.getElementById("AtomContext");
    ctx.innerText = '';
    for(const n in contextList){
        ctx.innerText += contextList[n].data;
    }
}
