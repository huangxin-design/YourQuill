
class Directory extends Obj {
	constructor(arg = false)
	{
		super("/api/directory", arg);
	}
};

function toDirectories(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Directory(x));
    return ret;
}
