/*6️⃣ Error Handling with async/await
Write a function:
async function getUser(id)
Rules:
if id === 1 → resolve {name:"John"}
else → throw "User not found"
Handle error using try/catch.*/
async function getUser(id){
    try{
        const result = await new Promise((resolve, reject) => {
            setTimeout(()=>{
                if(id === 1){
                    resolve({name:"John"});
                }else{
                    reject("User not found");
                }
            },1000);
        });
        console.log(result);
    }catch(err){
        console.log(err);
    }
}
getUser(12);