
class Field extends Obj {
	constructor(arg = false)
	{
		super("/api/field", arg);
	}
};


function toFields(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Field(x));
    return ret;
}
