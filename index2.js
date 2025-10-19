//5.1
import colors from "colors";
import fs from "fs";
//1
//2 אופציות
//5.5
colors.setTheme({
    theme:["green","underline"]
 });
 
console.log("my name is:".theme);
console.log("ahuvi azulay"['rainbow']);
console.log('i like cake and pies'.underline.red) 

//2
try {
    const data = fs.readFileSync('colors.txt', 'utf8'); 
    const lines = data.split('\n');//זה בעצם מפצל לשורות

// מערך צבעיםי
const colorsList = ['red', 'green', 'blue', 'yellow', 'magenta', 'aqua'];

// 3. לולאה על השורות  
lines.forEach((line, index) => {
    
    const color = colorsList[index];     
    if (line[color]) {
        console.log(line[color]); 
    } else {
        // במקרה ש-colors לא הופעל כראוי
        console.log(line);
    }
});
    // console.log("תוכן הקובץ הוא:", data.rainbow);
} catch (err) {
    // טיפול בשגיאות אם הקובץ לא נמצא או אין הרשאות
    console.error("אירעה שגיאה סינכרונית:", err);
}



