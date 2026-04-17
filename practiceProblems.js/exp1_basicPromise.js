/*1️⃣ Create a Basic Promise
Write a function:
function getNumber()
Requirements:
Return a Promise
After 1 second, resolve with value 10
Print the value using .then()*/
function getNumber(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(10);
        },1000);
    });
}
getNumber().then((result)=>{
    console.log(result);
});