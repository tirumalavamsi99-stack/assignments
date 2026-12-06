
let m: (string|number)[]=
  [
"ram", 2
  ]
console.log(m[1]);

let n: (string|number)[][]=
[
["Mathematics I",2],["Physics",3],
["Chemistry",2],["Computer Programming",3],
["Engineering Drawing",2],["Basic Electric Eng.",3]
];
console.log(n[0]);
console.log(n[0][0]);


let a: (string|number)[][][]=
[
[
["Mathematics I",2],["Physics",3],
["Chemistry",2],["Computer Programming",3],
["Engineering Drawing",2],["Basic Electric Eng.",3]
],
[
["Mathematics I",2],["Physics",3],
["Chemistry",2],["Computer Programming",3],
["Engineering Drawing",2],["Basic Electric Eng.",3]
],
[
["Data Structures ",88],["Discrete Mathematics",3],
["Digital Electronics",2],["Operating Systems",3],
["Signals and Systems",2],["Object-Oriented Prog.",3]
],
[
["Mathematics I",5],["Physics",3],
["Chemistry",2],["Computer Programming",3],
["Engineering Drawing",2],["Basic Electric Eng.",3]
],
[
["Probability & Stats ",86],["Machine Learning",88],
["Compiler Design",84],["Theory of Computation",95],
["Embedded Systems",73],["Computer Graphics",90]
]
]

console.log(a[2][3][0]);
console.log(a[2][4][0]);
console.log(a[4][2][1]);
console.log(a[4][5][1]);
