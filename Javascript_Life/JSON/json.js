let data={
    first_name:"somu",
    last_name:"raj",
    height:189,
    age:29,
    flag:false
}
//!stringify()
let Jsondata=JSON.stringify(data)
console.log(Jsondata);
console.log(typeof Jsondata);
console.log(Jsondata.first_name);//undefined
//!parse()
let converted=JSON.parse(Jsondata)
console.log(converted);
console.log(typeof converted);
console.log(converted.first_name);//somu

