/*
2️⃣0️⃣ Promise Chain Puzzle
javascript
Promise.resolve(1)
.then(x => x + 1)
.then(x => Promise.resolve(x + 1))
.then(console.log)
Question:
What prints?
*/
/* 
output:3*/
Promise.resolve(1)
.then(x => x + 1)//here output is two, as x is 1 (1+1) is 2 
.then(x => Promise.resolve(x + 1))//here output is three, as the value of x is 2 (2+1) is 3
.then(console.log)//the recent value of x that is 3 printed 