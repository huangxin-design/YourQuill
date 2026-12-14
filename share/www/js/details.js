var attrTable  = document.getElementById("AttributeTable");

var context     = document.getElementById("context");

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

function keyValue(table, key, value) {
    let tr = document.createElement('tr');
    let th = document.createElement('th');
    th.setAttribute('align', 'left');
    th.innerText = key;
    tr.appendChild(th);
    let td = document.createElement('td');
    td.innerText = value;
    tr.appendChild(td);
    table.appendChild(tr);
}

function atomHeader(data) {
    let ah  = document.getElementById("AtomHeader");
    if(ah == null)
        return;
    ah.innerHtml = '';  // clear
    keyValue(ah, 'ID', ID);
    keyValue(ah, 'Key', data.key);
    keyValue(ah, 'Brief', data.brief());
}

function atomAttributes(done = renderAttributes){
    if(ID == null)
        return;
    let url = pathRewrite(window.location, "/api/attributes", "atom=" + ID);
    console.log(url);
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
    if(context == null)
        return;
    if(ID == null)
        return;
}

