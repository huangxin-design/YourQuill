//	This is for a data table
var dataArray 	= [];
var layout	= TableLayout.VertFirst;

const colcnt = document.getElementById("columnSlider");
colcnt.addEventListener("change", arrayLayout);

function arrayLayout()
{
	var tt	= document.getElementById("dataTable");
    var cc 	= document.getElementById("columnSlider");

	var cols    = parseInt(cc.value);
	tt.innerHTML	= '';	// clear the old
	
	switch(layout){
	case TableLayout.VertFirst:
		vertFirstCardTable(tt, dataArray, cols);
		break;
	case TableLayout.WrapHorz:
		wrapHorzCardTable(tt, dataArray, cols);
		break;
	case TableLayout.Detailed:
		for(var idx =0; idx<dataArray.length; ++idx){
			var trow	= document.createElement('tr');
			tt.appendChild(trow);
			
		}
		break;
	}
}
