/*
 1️⃣9️⃣ Another Event Loop Puzzle
javascript
async function test(){
    console.log(1);
    await Promise.resolve();
    console.log(2);
}
console.log(3);
test();
console.log(4);
Predict output.*/
/*output
3
1
4//mistake written 3,1,2,4
2*/
async function test(){
    console.log(1);
    await Promise.resolve();
    console.log(2);
}
console.log(3);
test();
console.log(4);