
class Folder extends Obj {
	constructor(arg = false)
	{
		super("/api/folder", arg);
	}
};


function toFolders(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Folder(x));
    return ret;
}
