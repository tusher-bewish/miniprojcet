
// function getUser(callback) {
//   setTimeout(() => {
//     console.log("👤 User fetched");
//     callback({ id: 1, name: "Abib" });
//   }, 1000);
// }


// function getPosts(userId, callback) {
//   setTimeout(() => {
//     console.log("📝 Posts fetched for user:", userId);
//     callback([{ id: 101, title: "My first post" }]);
//   }, 1000);
// }

// function getComments(postId, callback) {
//   setTimeout(() => {
//     console.log("💬 Comments fetched for post:", postId);
//     callback(["Nice post!", "Great read!"]);
//   }, 1000);
// }

// getUser((user) => {
//   getPosts(user.id, (posts) => {
//     getComments(posts[0].id, (comments) => {
//       console.log(comments);
//     });
//   });
// });


// function getUser(callback){
//     setTimeout(() => {
//         console.log("hey hello")
//         callback({id:1, name:"Tusher"})
//     }, 2000);
// }

// function getPosts(userId, callback){
//     setTimeout(()=>{
//         console.log("my id number:", userId);
//         callback({id:101, title:"my frist post"})
//     }, 2000)
// }
// function getComments(postId, callback){
//     setTimeout(()=>{
//         console.log("Comments fetched for post:", postId);
//         callback("nice: post, great: post ")
        
//     }, 2000)
// }
// getUser((user)=>{
//     getPosts(user.id, (posts)=>{
//         getComments(posts.id,(Comments)=>{
//             console.log(Comments);
            
//         });
//     });
// });

let questions = [
  { q: "2 + 2 = ?", options: [3, 4, 5], answer: 4 },
  { q: "Capital of Bangladesh?", options: ["Dhaka", "Delhi", "Kathmandu"], answer: "Dhaka" },
  { q: "Which language runs in the browser?", options: ["Python", "C++", "JavaScript"], answer: "JavaScript" },
  { q: "Who created JavaScript?", options: ["Brendan Eich", "Bill Gates", "Elon Musk"], answer: "Brendan Eich" }
];

let current = 0;
let score = 0;

document.getElementById("start").addEventListener("click", startQuiz);

function startQuiz() {
  document.getElementById("start").style.display = "none";
  showQuestion();
}

function showQuestion() {
  let q = questions[current];
  let html = `<h2>Question ${current + 1} of ${questions.length}</h2>`;
  html += `<p style="font-size:20px;">${q.q}</p>`;
  
  q.options.forEach(o => {
    html += `<button onclick="checkAnswer('${o}')" 
      style="margin:5px; padding:10px 15px;">${o}</button>`;
  });
  
  document.getElementById("quiz").innerHTML = html;
}

function checkAnswer(selected) {
  let correct = questions[current].answer;
  if (selected == correct) {
    alert("✅ Correct!");
    score++;
  } else {
    alert(`❌ Wrong! Correct answer was: ${correct}`);
  }

  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  document.getElementById("quiz").innerHTML = `
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
    <button onclick="location.reload()" style="padding:10px 15px;">Play Again</button>
  `;
}