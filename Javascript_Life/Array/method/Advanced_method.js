//!map()
// let Array=[1,2,3,4,5]
// function multi(x){
//     return x*5
// }
// let new_Array = Array.map(multi)
// console.log(new_Array);

// let Array=[1,2,3,4,5]
// let new_Array = Array.map(x=> x*5)
// console.log(new_Array);

// let Array=[1,2,3,4,5]
// Array.map((Item,indexe,orgarray)=>
// {
//     console.log(Item,indexe,orgarray);
    
// })

//?cube
// let Array=[1,2,3,4,5]
// let new_Array = Array.map(x=> x**3)
// console.log(new_Array);



//!filter()
// let Array=[1,2,3,4,5]
// let res=Array.filter((Item,indexe,orgarray)=>Item%2)
// console.log(res);

//?filter name greather than 5
// let Array=["somu","rajesh","rani","ravikumar","suresha"]
// let res=Array.filter((Item,indexe,orgarray)=>Item.length>5)
// console.log(res);

//?names start with r
// let Array=["somu","rajesh","rani","ravikumar","suresha"]
// let res=Array.filter((Item,indexe,orgarray)=>Item.startsWith("r"))
// console.log(res);

 //?empty string from array
//  let Array=["","rajesh","rani","","suresha"]
// let res=Array.filter((Item,indexe,orgarray)=>Item!="")
// console.log(res);

//?name which consits of a
//  let Array=["somu","rajesh","rani","kin","suresha"]
// let res=Array.filter((Item,indexe,orgarray)=>Item.includes("a"))
// console.log(res);

//?filters number which constit 5
//  let Array=[55,35,98,45,60]
// let res=Array.filter((Item,indexe,orgarray)=>Item.toString().includes(5))
// console.log(res);

//!reduce()
//  let Array=[1,2,3,4,5,6,7,8,9,10]
// let res=Array.reduce((sum,curval)=>sum+curval)
// let res=Array.reduce((sum,curval)=>sum+curval,100)
// let res=Array.reduce((prd,curval)=>prd*curval)
// console.log(res);

//?find sum of even number in array
//  let Array=[1,2,3,4]
// let news=Array.filter((Item,indexe,orgarray)=>Item%2==0)
// let res=news.reduce((sum,news)=> sum+news)
// console.log(res);

//?count of odd numbers in given array
// let Array = [1, 2, 3, 4];
// let news = Array.filter((Item, index, orgarray) => Item % 2);
// let res = news.reduce((count, news) => count + 1, 0);
// console.log(res); // 2

//?find sum of squares of elemnts
// let Array = [1, 2, 3, 4];
// let news = Array.map((Item) => Item * Item);
// let res = news.reduce((sum, Item) => sum + Item, 0);
// console.log(res); // 30

//?count how many numbers divisble by 2 and 3 
// let Array = [2, 3, 6, 9, 12, 15, 18];
// let news = Array.filter((Item) => Item % 2 == 0 && Item % 3 == 0);
// let res = news.reduce((count) => count + 1, 0);
// console.log(res); // 3

//?find total number of characters in all string 
// let Array = ["Java", "Python", "HTML"];
// let news = Array.map((Item) => Item.length);
// let res = news.reduce((sum, Item) => sum + Item, 0);
// console.log(res); // 15
