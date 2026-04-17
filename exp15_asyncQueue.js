/*### 1️⃣5️⃣ Async Queue
Create a system where:
tasks run one after another
Example:
queue.add(task1)
queue.add(task2)
queue.add(task3)

function performTask(taskName){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log(`${taskName} is completed`);
            resolve(taskName);
        },1000);
    });
}
let queue1 = [
    ()=>performTask("task1"),
    ()=>performTask("task2"),
    ()=>performTask("task3"),
];
async function execute(queue) {
    for (let queues of queue){
        await queues();
    }
    console.log("All tasks executed");

    
}
execute(queue1);
 */
//actual way
//This prevents starting another loop.The original loop keeps running.
class AsyncQueue{
    constructor(){
        this.queue = [];
        this.running = false;
    }
    add(task){
        this.queue.push(task);
        this.run();
    }
    async  run() {
        if(this.running) return;
        this.running = true;
        while(this.queue.length>0){
            let task1 = this.queue.shift();
            await task1();
        }
        console.log("All tasks are completed sequentially");
        this.running = false;

        
    }
}
const queue =  new AsyncQueue();
async function performTask(taskName,delay){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log(`${taskName} is completed`);
            resolve(taskName);
        },delay);
    });
    
}
let queue2 = [
    ()=>performTask("task1",1000),
    ()=>performTask("task2",2000),
    ()=>performTask("task3",500),
];
queue.add(queue2[0]);
queue.add(queue2[1]);
queue.add(queue2[2]);


