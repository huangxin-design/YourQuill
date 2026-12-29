/*
	
	Common javascript helper for "browsers"

 */

var filters			= [];
var dataArray    	= [];
var layout			= TableLayout.VertFirst;

var atomList		= [];
var bookList		= [];
var catList         = [];
var charList		= [];
var classList		= [];
var dirList			= [];
var	docList			= [];
var entityList		= [];
var eventList		= [];
var fieldList		= [];
var folderList		= [];
var fragList		= [];
var gameList		= [];
var groupList		= [];
var leafList		= [];
var orgList			= [];
var placeList		= [];
var rootList		= [];
var tagList			= [];
var thingList		= [];
var userList        = [];

	// Controls...

const colSlider	= document.getElementById("ColumnSlider");
const colInput	= document.getElementById("ColumnInput");

var	colCount 		= 3;

if(colSlider != null){
    if(sessionStorage.getItem("ColumnCount")){
        colSlider.value = sessionStorage.getItem("ColumnCount");
        colCount        = parseInt(sessionStorage.getItem("ColumnCount"));
    }
    
	colSlider.addEventListener("change", function(){
        sessionStorage.setItem("ColumnCount", colSlider.value);
		colCount = parseInt(colSlider.value);
		relayout();
	});
}

	// Data tables
const atomTable		= document.getElementById("AtomTable");
const bookTable		= document.getElementById("BookTable");
const catTable      = document.getElementById("CategoryTable");
const charTable		= document.getElementById("CharacterTable");
const classTable	= document.getElementById("ClassTable");
const dirTable		= document.getElementById("DirectoryTable");
const docTable		= document.getElementById("DocumentTable");
const entityTable	= document.getElementById("EntityTable");
const eventTable	= document.getElementById("EventTable");
const fieldTable	= document.getElementById("FieldTable");
const folderTable	= document.getElementById("FolderTable");
const fragTable		= document.getElementById("FragmentTable");
const gameTable		= document.getElementById("GameTable");
const groupTable	= document.getElementById("GroupTable");
const leafTable		= document.getElementById("LeafTable");
const orgTable		= document.getElementById("OrganizationTable");
const placeTable	= document.getElementById("PlaceTable");
const rootTable		= document.getElementById("RootTable");
const tagTable		= document.getElementById("TagTable");
const thingTable	= document.getElementById("ThingTable");
const userTable     = document.getElementById("UserTable");

var dataTable		= nonnull([ 
	atomTable, 
	bookTable, 
    catTable,
	charTable, 
	classTable, 
	dirTable, 
	docTable,
	entityTable,
	eventTable,
	fieldTable,
	folderTable,
	fragTable,
	gameTable,
	groupTable,
	leafTable,
	orgTable,
	placeTable,
	rootTable,
	tagTable,
	thingTable,
    userTable,
    document.getElementById("DataTable")
]);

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


function reloadCategories(){
	fetch(pathRewrite(window.location, "/api/categories"))
		.then((response) => response.json())
		.then((data) => 
		{
			catList            = toCategories(data.categories);
			if(dataTable == catTable){
				dataArray		= catList;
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
			classList            = toClasses(data.classes);
			if(dataTable == classTable){
				dataArray		= classList;
				relayout();
			}
		}
	);
}


function reloadDirectories(){
	fetch(pathRewrite(window.location, "/api/directories"))
		.then((response) => response.json())
		.then((data) => 
		{
			dirList            = toDirectories(data.directories);
			if(dataTable == dirTable){
				dataArray		= dirList;
				relayout();
			}
		}
	);
}

function reloadDocuments(){
	fetch(pathRewrite(window.location, "/api/documents"))
		.then((response) => response.json())
		.then((data) => 
		{
			docList            = toDocuments(data.documents);
			if(dataTable == docTable){
				dataArray		= docList;
				relayout();
			}
		}
	);
}


function reloadEntities(){
	fetch(pathRewrite(window.location, "/api/entities"))
		.then((response) => response.json())
		.then((data) => 
		{
			entityList            = toEntities(data.entities);
			if(dataTable == entityTable){
				dataArray		= entityList;
				relayout();
			}
		}
	);
}


function reloadEvents(){
	fetch(pathRewrite(window.location, "/api/events"))
		.then((response) => response.json())
		.then((data) => 
		{
			eventList            = toEvents(data.events);
			if(dataTable == eventTable){
				dataArray		= eventList;
				relayout();
			}
		}
	);
}


function reloadFields(){
	fetch(pathRewrite(window.location, "/api/fields"))
		.then((response) => response.json())
		.then((data) => 
		{
			fieldList            = toFields(data.fields);
			if(dataTable == fieldTable){
				dataArray		= fieldList;
				relayout();
			}
		}
	);
}


function reloadFolders(){
	fetch(pathRewrite(window.location, "/api/folders"))
		.then((response) => response.json())
		.then((data) => 
		{
			folderList            = toFolders(data.folders);
			if(dataTable == folderTable){
				dataArray		= folderList;
				relayout();
			}
		}
	);
}


function reloadFragments(){
	fetch(pathRewrite(window.location, "/api/fragments"))
		.then((response) => response.json())
		.then((data) => 
		{
			fragList            = toFragments(data.fragments);
			if(dataTable == fragTable){
				dataArray		= fragList;
				relayout();
			}
		}
	);
}

function reloadGames(){
	fetch(pathRewrite(window.location, "/api/games"))
		.then((response) => response.json())
		.then((data) => 
		{
			gameList            = toGames(data.games);
			if(dataTable == gameTable){
				dataArray		= gameList;
				relayout();
			}
		}
	);
}


function reloadGroups(){
	fetch(pathRewrite(window.location, "/api/groups"))
		.then((response) => response.json())
		.then((data) => 
		{
			groupList            = toGroups(data.groups);
			if(dataTable == groupTable){
				dataArray		= groupList;
				relayout();
			}
		}
	);
}


function reloadLeafs(){
	fetch(pathRewrite(window.location, "/api/leafs"))
		.then((response) => response.json())
		.then((data) => 
		{
			leafList            = toLeafs(data.leafs);
			if(dataTable == leafTable){
				dataArray		= leafList;
				relayout();
			}
		}
	);
}


function reloadOrganizations(){
	fetch(pathRewrite(window.location, "/api/organizations"))
		.then((response) => response.json())
		.then((data) => 
		{
			orgList            = toOrganizations(data.organizations);
			if(dataTable == orgTable){
				dataArray		= orgList;
				relayout();
			}
		}
	);
}


function reloadPlaces(){
	fetch(pathRewrite(window.location, "/api/places"))
		.then((response) => response.json())
		.then((data) => 
		{
			placeList            = toPlaces(data.places);
			if(dataTable == placeTable){
				dataArray		= placeList;
				relayout();
			}
		}
	);
}


function reloadRoots(){
	fetch(pathRewrite(window.location, "/api/roots"))
		.then((response) => response.json())
		.then((data) => 
		{
			rootList            = toRoots(data.roots);
			if(dataTable == rootTable){
				dataArray		= rootList;
				relayout();
			}
		}
	);
}


function reloadTags(){
	fetch(pathRewrite(window.location, "/api/tags"))
		.then((response) => response.json())
		.then((data) => 
		{
			tagList            = toTags(data.tags);
			if(dataTable == tagTable){
				dataArray		= tagList;
				relayout();
			}
		}
	);
}


function reloadThings(){
	fetch(pathRewrite(window.location, "/api/things"))
		.then((response) => response.json())
		.then((data) => 
		{
			thingList            = toThings(data.things);
			if(dataTable == thingTable){
				dataArray		= thingList;
				relayout();
			}
		}
	);
}


function reloadUsers(){
	fetch(pathRewrite(window.location, "/api/users"))
		.then((response) => response.json())
		.then((data) => 
		{
			userList            = toUsers(data.users);
			if(dataTable == userTable){
				dataArray		= userList;
				relayout();
			}
		}
	);
}

