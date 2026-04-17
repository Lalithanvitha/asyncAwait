/*### 1️⃣4️⃣ Cancelable Promise
Create:
makeCancelable(promise)
Return:
promise
cancel()
A cancelable promise wraps an existing promise and provides a cancel() method.
If cancel is called before the promise resolves, the wrapper rejects instead of resolving.
.then() runs when original promise resolves, as we are cancelling the promise before it resolves
there will be two cases if not cancelled resolve or else cancel the promise
.catch() is called when promise is not resolved ,if the promise is cancelled before the rejection
there will be two cases if not cancel reject or else cancel the promise

let cancellable = makeCancelable(fetchAPI());
Now cancellable becomes:
{                                         |
   wrappedPromise: Promise { <pending> }, |----> it is an object
   cancel: function                       |
}                                         |
So the structure is:
cancellable
   ├── wrappedPromise
   └── cancel()*/
function makeCancelable(promise){
    let cancelled = false;
    let wrappedPromise = new Promise((resolve, reject) => {
        promise
        .then((result)=>{
            if(cancelled){
                reject("Promise is cancelled");
            }else{
                resolve(result);//mistake --> written value instead of result
            }
        }).catch((err)=>{
            if(cancelled){
                reject("Promsie is cancelled")
            }else{
                reject(err);//mistake --> written reason instead of err
            }
        });
    });
    return{
        wrappedPromise,
        cancel(){
            cancelled = true;
        }
    }

}
function fetchAPI(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Data received");
        },3000);
    });
}
let cancellable = makeCancelable(fetchAPI());//here cancellable is an object & we're accessing object.property
cancellable.wrappedPromise// mistake --> written promise instead of wrappedPromise  
.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log(err);
})
setTimeout(() => {
   cancellable.cancel();//mistake --> written cancel instead of cancel()
}, 1000);
/*for every call of the function makeCacelable() it creates a object
{                                         |
   wrappedPromise: Promise { <pending> }, |----> it is an object
   cancel: function                       |
} 
so, if you replace cancellable with function call ,it is caled twice and creates two objects.
however if you use cancellable only once the function is called only one object is created and setTImeOut
operation is done on same object.*/