let studname = ["savi" ,"hari" , "siva"]
//console.log(studname)
//console.log(studname[1])
studname.push("vijay")
//console.log(studname)
studname.pop()
//console.log(studname)
studname.shift()
//console.log(studname)
studname.unshift("jeni")
//console.log(studname)
//console.log(studname.includes("javascripts"))
studname.reverse()
//console.log(studname)
studname.sort()
//console.log(studname)
let studname1=["a", "b", "c"]
let studname2=studname1.concat(studname)
//console.log(studname2)

/*
let a=[1,2,3]
let b=a.map(num=>num*3)
//console.log(b)

let c=[1,2,3,4]
let d=c.filter(num=>num>2)
//console.log(d)



let a1=[1,2,3,4]
let sum=a1.reduce((total,numb)=>total+numb)
console.log(sum)


let i=[1,2,3,4,5]
let j=i.slice(2,4)
console.log(j)


let k=[3,2,4,6,7,1]
let l=k.splice(0,5,18)
console.log(l)
*/

let i="savithadevi"
console.log(i.length)
console.log(i.toUpperCase())
console.log(i.toLowerCase())
console.log(i.includes("devi"))
console.log(i.indexOf("a"))
console.log(i.lastIndexOf("a"))
console.log(i.endsWith("a"))
console.log(i.slice(2,7))
console.log(i.trim())
console.log(i.replace("savithadevi", "arunkumar"))
console.log(i.replaceAll("a", "7"))
console.log(i.charAt(5))
console.log(i.startsWith("s"))
console.log(i.concat(" is learning playwright"))