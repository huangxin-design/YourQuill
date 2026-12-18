class Document extends Obj {
	constructor(arg = false)
	{
		super("/api/document", arg);
	}
};

function toDocuments(data) {
    var ret = [];
    for( const x of data)
        ret.push(new Document(x));
    return ret;
}
