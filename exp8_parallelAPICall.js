/*8️⃣ Parallel API Calls
Create functions:
fetchUsers()
fetchPosts()
fetchComments()
Each returns a Promise.
Use Promise.all() to run them in parallel.*/
const fetchUsers = ()=>new Promise((resolve, reject) => {resolve({user:"John"})});
const fetchPosts = ()=>new Promise((resolve, reject) => {resolve({posts:123})});
const fetchComments = ()=>new Promise((resolve, reject) => {resolve("Comments")});
Promise.all([fetchUsers(), fetchPosts(), fetchComments()])
.then((result)=>{
    console.log(result);
})