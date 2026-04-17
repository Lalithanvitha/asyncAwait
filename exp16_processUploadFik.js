/*Level 6 — Real Backend Scenario
 1️⃣6️⃣ Process File Uploads
Simulate:
uploadFile(file)
Upload **multiple files**.
Rules:
Max 2 uploads at a time
*/
function uploadFile(file){
    return new Promise((resolve, reject) => {
        console.log(`Uploading ${file}`);
        setTimeout(()=>{
            console.log(`${file} uploaded`);
            resolve(file);
        },1000);
    });
}
async function processFileUpload(files, limit){
    let index = 0;
    async function worker(){
        while(index<files.length){
           const file = files[index];
           index++;
           await uploadFile(file);
        }
    }
    const workers = [];
    for(let i=0; i<limit; i++){
        workers.push(worker());
    }
    await Promise.all(workers);
    console.log("All tasks uploaded");
} 
files = ["files1.jpg", "files2.jpg", "files3.jpg", "files5.jpg"];
processFileUpload(files,2);
