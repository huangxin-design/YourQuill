
class Atom extends Obj {
	constructor(arg = false)
	{
		super("/api/atom", arg);
	}

    icon(){
        return this.data.icon;
    }

    title(){
        return this.data.name;
    }
    
    brief(){
        return this.data.brief;
    }

    url(){
        return `/atom?id=${this.id}`;
    }
};


function toAtoms(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Atom(x));
    return ret;
}
