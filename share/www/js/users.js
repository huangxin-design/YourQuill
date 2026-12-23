
class User extends Obj {
	constructor(arg = false)
	{
		super("/api/user", arg);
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
        return `/user?id=${this.id}`;
    }
};


function toUsers(data) {
    var ret = [];
    for( const x of data)
        ret.push(new User(x));
    return ret;
}
