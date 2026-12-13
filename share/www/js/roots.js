
class Root extends Obj {
	constructor(arg = false)
	{
		super("/api/root", arg);
	}
};


function toRoots(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Root(x));
    return ret;
}
