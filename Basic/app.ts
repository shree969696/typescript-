
var uname:string="yash"
var st:number=23


console.log(uname)
console.log(st)


// primitive 
 // number ,string,null,undefined,boolean,symbol
 var num:number=12
 console.log("this is number",num)

 var str:string="yash"
 console.log("this  str",str)

  var isactive:boolean=true
  console.log(isactive)

   var test:null=null
   console.log(test)

   var und:undefined
   console.log(und)

   // object type 

var  arr1:number[]=[1,2,3]
console.log(arr1)

var tuple:[number]=[2]
console.log(tuple)

//  special types 
var  pro:any=true // with any we can assign any value 

console.log(pro)


var  Un:unknown=12  //  sam like any just we check before useing that variable 
if(typeof Un=== "number")
{
  console.log("this is number ")
}
if(typeof Un==="string")
{
     console.log("this is string")
}


// advance 

var  test2:number | string = "yash"  // union  it cant hold both value string and number 

 console.log(test2)

 // intersection we can combine 2 type 
 type value={num1:number}
 type valu2={num2:string}

 type inter= value & valu2

  var ntest:inter={num1:12 , num2:"23"}
  console.log(ntest)


  // type alias we can creat own data type 
   type id=string | number
   var n:id=23

   // enum 
//    enum Roles {
//     admin,
//      user
//    }

//    var isadmin:Roles=Roles.admin
//     console.log(isadmin)


