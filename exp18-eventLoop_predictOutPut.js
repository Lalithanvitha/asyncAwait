

/*#Level 7 — Event Loop Understanding
1️⃣8️⃣ Predict Output
javascript
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
Question:
Predict output
Explain why
*/
/*output:
start
End 
Promise 
TimeOut 
JavaScript executes synchronous code first.
After the call stack becomes empty, the event loop processes the microtask queue (Promises) before the macrotask queue (setTimeout, setInterval).
Therefore the Promise callback runs before the setTimeout callback even though the timeout delay is 0.*/
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
