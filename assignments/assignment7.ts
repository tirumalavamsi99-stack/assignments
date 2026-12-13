let sentence: string = "Java programming is fun and challenging";
//console.log(sentence);
//console.log(sentence.toUpperCase());
//console.log(sentence.toLowerCase());

let word: string[] = sentence.split(" ")
//console.log(word);
console.log(word.length);
word.reverse();
//console.log(word.join(" "));

let reverseString = word.toString();
//console.log(reverseString);
console.log(reverseString.replace(/,/g, " "));

