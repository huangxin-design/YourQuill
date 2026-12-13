var attributes  = document.getElementById("attributes");

var context     = document.getElementById("context");

// If present... table of iamges...
var images  = document.getElementById("images");

// If present, a generic image
var image   = document.getElementById("image");

// If present... a bio image
var bioImg  = document.getElementById("bioImage");

// If present... a flag image
var flagImg = document.getElementById("flagImage");

// our "title" element
var title   = document.getElementById("title");

var apiUrl  = null;

var pageData    = null;

function run(api, parse, done ){
    apiUrl  = api;
    
    fetch(pathRewrite(window.location, api))
        .then((response) => response.json())
        .then((data) => 
        {
            pageData    = parse(data);
            if(title != null){
                title.innerText         = pageData.title();
            }
            document.title          = pageData.title();
            done(pageData);
        }
    );
    
}
