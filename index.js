
import { appendFileSync } from 'fs';
// for (let i = 1; i <= 15; i++) {
//     const spaces = ' '.repeat(i - 1); // i-1 רווחים
//     console.log(spaces + "HELLO");
//   }
import padLeft from "pad-left";
let word="";
for (let i = 1; i <= 15; i++) {
    word+=padLeft("hello world", "hello world".length + i -1, ' ');
    console.log(padLeft("hello world", "hello world".length + i -1, ' '));
}

  // יוצרים או מעדכנים קובץ padLeft.txt עם תוכן הפונקציה
  fs.writeFile('padLeft.txt', word, (err) => {
    if (err) {
      console.error('Error writing file:', err);
    } else {
      console.log('padLeft.txt נוצר בהצלחה בתיקיית הפרויקט!');
    }
  });

