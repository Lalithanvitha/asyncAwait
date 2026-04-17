/*4️⃣ Chain Promises
Create three functions:
getUser()
getOrders(user)
getOrderDetails(order)
Each should return a Promise.
Chain them using .then().*/
function getUser(){
    return new Promise((resolve, reject) => {
        resolve({user:"John"});
    });
}
function getOrders(user){//Even though user is passed, it is not used.JavaScript allows unused parameters.
    return new Promise((resolve, reject) => {
        console.log("Fetching orders from user: ",user.user)
        resolve([{orderId:101},{orderId:202}]);
    });
}
function getOrderDetails(order){
    return new Promise((resolve, reject) => {
        resolve({orderId:order.orderId,product:"laptop"});
    });
}
getUser()
.then((user)=>{
    console.log(user);
     return (getOrders(user))
})
.then((order)=>{
    console.log(order);
    return (getOrderDetails(order[0]));
})
.then((details)=>{
    console.log(details);
    console.log("All promises resolved");
})
.catch((err)=>{
    console.log(err);
});