/*# Level 5 — Advanced Backend Thinking ### 1️⃣3️⃣ Timeout Wrapper Create:
promiseTimeout(promise, time)
Rules:
If promise takes too long → reject "Timeout"
Example:
promiseTimeout(fetchData(), 2000)
We need two things running simultaneously:
1️⃣ The original promise
2️⃣ A timeout timer
Whichever finishes first determines the result.
This is usually implemented using Promise.race().*/
 function promiseTimeOut(promise, time) {
    return Promise.race([      
       promise,
       new Promise((resolve, reject) => {
        setTimeout(()=>{
            reject("TimeOut");
        },time);
       })
    ]);
 }
function fetchAPI(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Data received");
        },5000);
    });
}
promiseTimeOut(fetchAPI(),6000)
.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log(err);
});