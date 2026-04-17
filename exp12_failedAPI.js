/*1️⃣2️⃣ Retry Failed API
Write a function:
fetchWithRetry(apiCall, retries)
Rules:
If API fails → retry
Retry maximum 3 times*/
async function fetchWithRetry(apiCall, retries){
    try{
        const result = await apiCall();//2 - apiCall() calls fetchAPI()
        
        return result;//if API success result will return else goes to the catch(err) block
    }catch(err){
        if(retries>0){
            console.log("No of retries: ",retries);
            return fetchWithRetry(apiCall, retries-1);
        }else{
            throw err;//this error is for retries
        }
    }
}
function fetchAPI(){
    return new Promise((resolve, reject) => {
        const success = Math.random()>0.8;
        console.log(success);
        setTimeout(()=>{
            if(success){
                resolve("API success");
            }else{
                reject("API reject");
            }
        },1000);
    });
}
fetchWithRetry(fetchAPI,3)//1- this function is called first
.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log(err);// this err is for reject
});
//another way not recommended
function fetchWithRetry1(apiCall,retries){
    return new Promise((resolve, reject) => {
        return apiCall()
        .then((result)=>{
            resolve(result);//mistake1 written : return result
        })
        .catch((err)=>{
            if(retries>0){
                console.log("No of retries: ",retries);
                resolve( fetchWithRetry1(apiCall,retries-1));//mistake 2 , written : return fetchWithREtry1(..)
            }else{
                reject(err);//mistake 3 , written : throw(err);

            }
        });
    });
}
async function fakeAPI() {
    const success = Math.random() > 0.8;
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
             if(success){
            resolve("API successful");
            }else{
            reject("API is rejected");
            }
        },1000);
        
    });
    
}
async function runFunc(){
    try{
        const result = await fetchWithRetry1(fakeAPI,3);
        console.log(result);
    }
    catch(err){
        console.log(err);
    }
}
runFunc();