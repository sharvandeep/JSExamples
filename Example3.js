// // let today = new Date();
// // console.log("Date:",today);

// let students = ["Deepak","Anjali","Rahul"];
// // students.push("Sita");
// // console.log(students)
// // students.unshift("Amit");
// // console.log(students)
// // students.splice(2,1,"Raj");
// // console.log(students)
// // students.pop("Deepak");
// // console.log(students)

// for(let student of students){
//     console.log(student);
// }

// console.log("While loop-Roll Numbers:");
// let rn = 101;
// while(rn<=103){
//     console.log("Roll No:",rn);
//     rn++;
// }
console.log("Do...while loop-Hostel Floors:");
let floor=1;
do{
    console.log("Hostel Floor:",floor);
    floor++;
}while(floor<=3)
    let studentMap = new Map();
studentMap.set("101",{name:"Deepak",dept:"CSE"});
studentMap.set("102",{name:"Anjali",dept:"ECE"});
studentMap.set("103",{name:"Rahul",dept:"MECH"});
console.log("Student 101:",studentMap.get("101"));
console.log("Student 102:",studentMap.get("102"));
console.log("Student 103:",studentMap.get("103"));