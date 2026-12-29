class Fragment extends Obj {
	constructor(arg = false)
	{
		super("/api/fragment", arg);
	}
};

function toFragments(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Fragment(x));
    return ret;
}
