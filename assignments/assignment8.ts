let paragraph: string = "Java is a popular programming language. Java is used for web development, mobile applications, and more.";

let sentence: string[] = paragraph.split(". ");
//console.log(sentence);
let word: string[];
let count: number = 0;
let index: number = 0;
for (let i of sentence) {
    //console.log(i);
    word = i.split(" ")
    //console.log(word);
    for (let j of word) {
        if (j ==='Java')
        {
            count++;
            console.log(index);
        }
        index++;
    }
}
console.log(`${count}`);