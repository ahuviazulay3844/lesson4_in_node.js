
import  fs from 'fs';
import padLeft from "pad-left";
import { isUpperCase } from "text-is-upper-case";
import colors from "colors";
//1
let word="";
for (let i = 1; i <= 15; i++) {
    word+=padLeft("hello world", "hello world".length + i -1, ' ');
    console.log(padLeft("hello world", "hello world".length + i -1, ' '));
    if (i % 2 !== 0) 
        {
            console.log(`איטרציה ${i} (אי-זוגי): תוצאת בדיקת אותיות גדולות: ${isUpperCase(word)}`);
        }
}
//2
  // יוצרים או מעדכנים קובץ padLeft.txt עם תוכן הפונקציה
  fs.writeFile('padLeft.txt', word, (err) => {
    if (err) {
      console.error('Error writing file:', err);
    } else {
      console.log('padLeft.txt נוצר בהצלחה!');
    }
  });
  //3
 //הוא הוצא משימוש יש דברים כמו REAPEAT שהם יותר יעילים ולא צריך להוריד חבילות בשבילם
//4
//מחזיר TRUE אם כל המחרוזת שיש בה אותיות  האם הם גדולות בלבד ו FALSE  אחרת.
console.log(isUpperCase("HELLO WORLD")); // true
console.log(isUpperCase("HELLO WORLD1")); // true
console.log(isUpperCase("HELLO WORlD1")); // false

