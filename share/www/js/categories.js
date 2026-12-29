class Category extends Obj {
	constructor(arg = false)
	{
		super("/api/category", arg);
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
        return `/category?id=${this.id}`;
    }
};


function toCategories(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Category(x));
    return ret;
}
