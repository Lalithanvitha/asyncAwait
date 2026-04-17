/*9️⃣ Handle Partial Failures
Use:
Promise.allSettled()
Simulate:
task1 resolve
task2 reject
task3 resolve
Print results like:
Task1 success
Task2 failed
Task3 success*/
function performTask(taskName,delay,shouldReject=false){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if(shouldReject){
                reject(`${taskName} failed`);
            }else{
                resolve(`${taskName} success`);
            }

        },delay);
    });
}
tasks = [
    performTask("Task1", 1000),
    performTask("Task2",2000,true),
    performTask("Task3",3000),
];
Promise.allSettled(tasks)
.then((results)=>{
    results.forEach(result => {
        if(result.status === "fulfilled"){
            console.log(result.value);
        }else{
            console.log(result.reason);
        }
        
    });

});