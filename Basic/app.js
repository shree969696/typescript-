"use strict";
var uname = "yash";
var st = 23;
console.log(uname);
console.log(st);
// primitive 
// number ,string,null,undefined,boolean,symbol
var num = 12;
console.log("this is number", num);
var str = "yash";
console.log("this  str", str);
var isactive = true;
console.log(isactive);
var test = null;
console.log(test);
var und;
console.log(und);
// object type 
var arr1 = [1, 2, 3];
console.log(arr1);
var tuple = [2];
console.log(tuple);
//  special types 
var pro = true; // with any we can assign any value 
console.log(pro);
var Un = 12; //  sam like any just we check before useing that variable 
if (typeof Un === "number") {
    console.log("this is number ");
}
if (typeof Un === "string") {
    console.log("this is string");
}
// advance 
var test2 = "yash"; // union  it cant hold both value string and number 
console.log(test2);
var ntest = { num1: 12, num2: "23" };
console.log(ntest);
var n = 23;
// enum 
//    enum Roles {
//     admin,
//      user
//    }
//    var isadmin:Roles=Roles.admin
//     console.log(isadmin)
