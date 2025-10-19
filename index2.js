//5.1
import colors from "colors";
import fs from "fs";
//1
console.log('i like cake and pies'.underline.red) 

//2
try {
    // הקוד עוצר כאן עד שהקובץ נקרא
    const data = fs.readFileSync('colors.txt', 'utf8'); 
    
    console.log("תוכן הקובץ הוא:", data);
} catch (err) {
    // טיפול בשגיאות אם הקובץ לא נמצא או אין הרשאות
    console.error("אירעה שגיאה סינכרונית:", err);
}