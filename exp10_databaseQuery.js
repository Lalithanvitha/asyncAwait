/*Level 4 — Backend Real-World Problems
🔟 Simulate Database Query
Create:
function getUserFromDB(id)
Rules:
Delay: 2 seconds
Return user object
Then create:
getOrders(userId)
Use async/await to fetch:
user → orders*/
function getUserFromDB(id){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const user = {id:id , name:"John"};
            resolve(user);
        },2000);
    });
}
function getOrders(userId){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            orders = [{orderId:101, userId:userId},{orderId:102, userId:userId}];
            resolve(orders);
        },1000);
    });

}
async function asyncFunc() {
    try{
        const users = await getUserFromDB(1);
        console.log(users);

        const orders = await getOrders(users.id);
        console.log(orders);

    }catch(err){
        console.log(err);
    }


    
}
asyncFunc();