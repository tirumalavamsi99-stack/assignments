let a: (string|number)[][][]=
[
[
["Mathematics I",78],["Physics",85],
["Chemistry",91],["Computer Programming",74],
["Engineering Drawing",88],["Basic Electrical Eng.",79]
],
[
["Mathematics II",82],["Mechanics",77],
["Environmental Sci.",93],["Basic Electronics",69],
["Engineering Physics",84],["Engineering Graphics",90]
],
[
["Data Structures ",88],["Discrete Mathematics",81],
["Digital Electronics",76],["Operating Systems",92],
["Signals and Systems",85],["Object-Oriented Prog.",78]
],
[
["Algorithms",91],["Computer Networks",73],
["Database Systems",89],["Microprocessors",80],
["Communication Eng.",76],["Software Engineering",87]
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