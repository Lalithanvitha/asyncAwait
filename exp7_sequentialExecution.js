/*7️⃣ Sequential Execution
Create:
task1()
task2()
task3()
Each returns a Promise with different delays.
Execute them sequentially using await.
Expected output:
Task1 done
Task2 done
Task3 done*/
function performTask(taskName,delay){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(`${taskName} is done`);

        },delay);
    });
}

async function executeSequentially() {
    tasks = [
   ()=> performTask("Task1",1000),
   ()=> performTask("Task2",2000),
   ()=> performTask("Task3",3000),
   ];
   for(task of tasks){
    const result = await task();
    console.log(result);
    }
    
}
executeSequentially();
/*In sequential execution one task should start and await until it finishes and then second task should start
so,if we use functions in task each task runs only when called in a sequential order.
However if we do not use arrow functions in tasks all tasks start to run at the same time (parallely)
task1 finishes after 1s, task2 finishes after 2s, task3 finishes after 3s and we have to use promise.all or promise.any or promise.allSettled on tasks as it is array*/
