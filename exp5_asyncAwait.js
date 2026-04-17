/*Level 2 — Async/Await
Focus: async functions, await
5️⃣ Convert Promise to Async/Await
Given:
function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data received"), 1000);
  });
}

Write an async function that:
await fetchData()
print result*/
function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>resolve("Data received"),1000)
    });
}
async function fetchData1() {
    const result = await fetchData();
    console.log (result);
    
}
fetchData1();