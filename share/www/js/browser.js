/*
	
	Common javascript helper for "browsers"

 */

var filters			= [];
var dataArray    	= [];
var layout			= TableLayout.VertFirst;

var atomList		= [];
var bookList		= [];
var charList		= [];
var classList		= [];
var fieldList		= [];

	// Controls...

const colSlider	= document.getElementById("ColumnSlider");
const colInput	= document.getElementById("ColumnInput");

var	colCount 		= 3;

if(colSlider != null){
	colSlider.addEventListener("change", function(){
		colCount = parseInt(colSlider.value);
		relayout();
	});
}

	// Data tables
const atomTable		= document.getElementById("AtomTable");
const bookTable		= document.getElementById("BookTable");
const charTable		= document.getElementById("CharacterTable");
const classTable	= document.getElementById("ClassTable");
const leafTable		= document.getElementById("LeafTable");
const fieldTable	= document.getElementById("FieldTable");

var dataTable		= null;

if(atomTable != null){
	dataTable		= atomTable;
} else if(bookTable != null){
	dataTable		= bookTable;
} else if(charTable != null){
	dataTable		= charTable;
} else if(classTable != null){
	dataTable		= classTable;
}

var classFilters	= document.getElementById("ClassFilters");

var doClasses		= (classFilters != null) || (classTable != null);
if(doClasses){
}


function relayout(){
	dataTable.innerHTML	= '';	// clear the old
	
	switch(layout){
	case TableLayout.VertFirst:
		vertFirstCardTable(dataTable, dataArray, colCount);
		break;
	case TableLayout.WrapHorz:
		wrapHorzCardTable(dataTable, dataArray, colCount);
		break;
	case TableLayout.Detailed:
		for(var idx =0; idx<dataArray.length; ++idx){
			var trow	= document.createElement('tr');
			dataTable.appendChild(trow);
		}
		break;
	}
}

function reloadAtoms(){
	fetch(pathRewrite(window.location, "/api/atoms"))
		.then((response) => response.json())
		.then((data) => 
		{
			atomList            = toAtoms(data.atoms);
			if(dataTable == atomTable){
				dataArray		= atomList;
				relayout();
			}
		}
	);
}

function reloadBooks(){
	fetch(pathRewrite(window.location, "/api/books"))
		.then((response) => response.json())
		.then((data) => 
		{
			bookList            = toBooks(data.books);
			if(dataTable == bookTable){
				dataArray		= bookList;
				relayout();
			}
		}
	);
}


function reloadCharacters(){
	fetch(pathRewrite(window.location, "/api/characters"))
		.then((response) => response.json())
		.then((data) => 
		{
			charList            = toCharacters(data.characters);
			if(dataTable == charTable){
				dataArray		= charList;
				relayout();
			}
		}
	);
}

function reloadClasses(){
	fetch(pathRewrite(window.location, "/api/classes"))
		.then((response) => response.json())
		.then((data) => 
		{
			atomList            = toAtoms(data.classes);
			if(dataTable == classTable){
				dataArray		= classList;
				relayout();
			}
		}
	);
}


