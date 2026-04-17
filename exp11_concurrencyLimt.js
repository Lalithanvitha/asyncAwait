/*1️⃣1️⃣ Concurrency Limit (Backend Interview Favorite)
You receive 10 API requests.
Create a function:
runTasks(tasks, limit)
Rules:
Run only 3 tasks at a time
Example:
tasks = [task1, task2, ... task10]
limit = 3*/
async function runTasks(tasks,limit){
    let index = 0;
    async function worker() {//We don't pass tasks to the worker function because the worker is defined inside runTasks and can access tasks through JavaScript closure. Passing it as an argument is redundant and unnecessary
        while(index<tasks.length){
            let currentIndex = index++;
            const result = await tasks[currentIndex]();
            console.log(result);
            
        }
        
    }
    const workers=[];
    for(let i = 0; i<limit; i++){
        workers.push(worker());
    }
    await Promise.all(workers);
    console.log("All promises resolved")
}
function performTask(taskName,delay){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(`${taskName} is done`);
        },delay);
    });
}
 const tasks=[
    ()=>performTask("Task1",1000),
    ()=>performTask("Task2",1200),
    ()=>performTask("Task3",3000),
    ()=>performTask("Task4",4000),
    ()=>performTask("Task5",2000),
    ()=>performTask("Task6",4500),
    ()=>performTask("Task7",500),
    ()=>performTask("Task8",3500),
    ()=>performTask("Task9",1500),
    ()=>performTask("Task10",6500),


];
runTasks(tasks,3);
/*Async Worker
worker()
   ↓
returns Promise
   ↓
Promise.all waits

Normal Worker
worker()
   ↓
returns undefined
   ↓
Promise.all cannot track it*/