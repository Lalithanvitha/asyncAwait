/*3️⃣ Convert Callback to Promise
Convert this into a Promise-based function:
function delay(callback) {
  setTimeout(() => {
    callback("Finished");
  }, 2000);
}
Expected usage:
delay().then(console.log)*/
function delay(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Finished");
        },2000);
    });
}
delay()
.then((result)=>{
    console.log(result);
})