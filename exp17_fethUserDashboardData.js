/*### 1️⃣7️⃣ Fetch User Dashboard Data
Simulate backend calls:
getUser()
getNotifications()
getMessages()
getSettings()
Fetch them **in parallel**.
Return combined response:
{
 user,
 notifications,
 messages,
 settings
}
*/
function getUser(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const user = {name:"John", userId:"John_123"}
            resolve (user); 
        },1000);
    });
}
function getNotifications(userId){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const notifications = {userId:userId, Notifications:12 };
            resolve(notifications);
        },2000);
    });
}
function getMessages(userId){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const messages = {userId:userId, messages:3};
            resolve(messages);
        },3000);
    });
}
function  getSettings(userId){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const settings = {userId:userId, settings:"light mode"};
            resolve(settings);
        },4000);
    });
}
async function fetchData(){
    const user = await getUser();
    const [notifications, messages, settings] = await Promise.all([getNotifications(user.userId), getMessages(user.userId), getSettings(user.userId)]);
    const dashboard = {
        user,
        notifications,
        messages,
        settings
    };
    console.log(dashboard);
}
console.log(fetchData());
/*dashboard does NOT fetch anything itself.
All the data fetching happens earlier, and dashboard only collects the results into one object.*/