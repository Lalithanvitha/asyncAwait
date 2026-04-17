/*2️⃣ Reject a Promise
Write a function:
function checkAge(age)
Requirements:
If age ≥ 18 → resolve "Allowed"
Else → reject "Not allowed"
Handle error using .catch()*/
function checkAge(age){
    return new Promise((resolve, reject) => {
        if(age>=18){
            resolve("Allowed");
        }else{
            reject("Not Allowed");
        }
    });
}
checkAge(2)
.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log(err);
})