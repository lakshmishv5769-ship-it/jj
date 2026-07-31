// -----------------------------
// Floating Hearts Animation
// -----------------------------

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="💖";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*25)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(createHeart,250);

// -----------------------------
// Music Button
// -----------------------------

document.getElementById("musicButton").onclick=function(){

    alert("🎵 Add your favourite romantic song later.");

}

// -----------------------------
// Love Letter
// -----------------------------

const letter=`Dear Muddu ❤️,

Happy Girlfriend's Day!

Today isn't just another day...

It's a celebration of YOU.

Thank you for making my life brighter.

Your smile is my favourite view.

Your happiness is my favourite wish.

Whenever life gets difficult,

I hope you always remember one thing...

You are appreciated.
You are valued.
You are loved.

May your dreams come true,
your smile never fade,
and your heart always stay happy.

Forever and Always,

❤️ Your Forever Person ❤️`;

let index=0;

function showLetter(){

document.getElementById("welcome").classList.add("hidden");

document.getElementById("letter").classList.remove("hidden");

typeLetter();

}

function typeLetter(){

if(index<letter.length){

document.getElementById("typing").innerHTML+=letter.charAt(index);

index++;

setTimeout(typeLetter,35);

}

}

// -----------------------------
// Quiz
// -----------------------------

const quiz=[

{
question:"Who misses you the most?",
answers:["Friends","Family","❤️ Your Forever Person ❤️"],
correct:2
},

{
question:"What's my favourite place?",
answers:["Home","Anywhere with Muddu ❤️","College"],
correct:1
},

{
question:"What do I wish for you every day?",
answers:["Lots of assignments 😂","Happiness ❤️","More exams 😅"],
correct:1
}

];

let current=0;
let level=1;
let score=0;

function startQuiz(){

document.getElementById("letter").classList.add("hidden");

document.getElementById("quiz").classList.remove("hidden");

loadQuestion();

}

function loadQuestion(){

document.getElementById("levelTitle").innerHTML=

"🎮 Love Quiz - Level "+level;

document.getElementById("question").innerHTML=

quiz[current].question;

let html="";

quiz[current].answers.forEach((answer,i)=>{

html+=`

<button onclick="checkAnswer(${i})">

${answer}

</button>

<br><br>

`;

});

document.getElementById("answers").innerHTML=html;

document.getElementById("score").innerHTML=

"Score : "+score;

document.getElementById("progress").style.width=

((current)/quiz.length)*100+"%";

}

function checkAnswer(i){

if(i===quiz[current].correct){

score++;

alert("Correct ❤️");

}else{

alert("Nice try 😊");

}

current++;
level++;

if(current<quiz.length){

loadQuestion();

}else{

document.getElementById("progress").style.width="100%";

setTimeout(()=>{

document.getElementById("quiz").classList.add("hidden");

document.getElementById("reward").classList.remove("hidden");

},300);

}

}

function nextChapter(){

document.getElementById("reward").classList.add("hidden");

document.getElementById("giftPage").classList.remove("hidden");

}
const gifts=[

"🤗 Unlimited Hugs",

"🍫 Chocolate Date",

"🎬 Movie Night",

"🚗 Long Drive",

"☕ Coffee Date",

"🌹 One Beautiful Rose",

"💌 A Secret Love Letter",

"❤️ One Wish Coupon",

"🍕 Pizza Date",

"🌙 Midnight Call"

];

function openGift(){

const random=

Math.floor(Math.random()*gifts.length);

document.getElementById("giftMessage").innerHTML=

"You unlocked:<br><br>"+gifts[random];

document.getElementById("giftBox").innerHTML="🎉";

document.getElementById("giftNext").style.display="inline-block";

}

function nextLoveGame(){

document.getElementById("giftPage").classList.add("hidden");

document.getElementById("reasonsPage").classList.remove("hidden");

nextReason();

}
const reasons = [

"Your beautiful smile 😊",
"Your caring heart ❤️",
"Your kindness 🌸",
"Your cute laugh 😄",
"Your honesty 🤍",
"Your support 💖",
"The way you understand me 🥹",
"Your eyes ✨",
"Your patience 🌹",
"The happiness you bring ☀️",

"Your sweet voice 🎶",
"The way you make me smile 😊",
"Your confidence 💪",
"Your positivity 🌈",
"The little things you do ❤️",
"Your loyalty 🤝",
"The way you care 💝",
"Your beautiful soul 🌸",
"Your Nose 🤗",
"Your love ❤️",

"The way you encourage me 🌟",
"Your innocence 🥺",
"Your beautiful personality 💐",
"Your warm heart 💞",
"The way you listen to me 👂",
"The way you make ordinary days special 🌷",
"Your strength 💪",
"The happiness in your eyes ✨",
"Your respect towards others 🌹",
"The way you trust me 🤍",

"Your lovely messages 📱",
"The excitement when I talk to you 😊",
"The memories we create 📸",
"Your cute reactions 😍",
"The way you care even in small things 💖",
"Your beautiful dreams 🌙",
"Your positive energy 🌈",
"The comfort I feel with you 🫂",
"The peace you bring into my life 🌸",
"Your adorable smile every day 😊",

"The way you make my heart happy ❤️",
"The way you inspire me 🌟",
"The joy of hearing your voice 🎵",
"The way you brighten my darkest days ☀️",
"The kindness in your heart 💗",
"The happiness you deserve every day 🌺",
"The future I imagine with you 💍",
"The way you make life more meaningful 🌍",
"Because you're simply YOU ❤️",
"And because you'll always be My Muddu 💖"

];


let reasonIndex=0;

function nextReason(){

    if(reasonIndex < reasons.length){

        document.getElementById("reasonCount").innerHTML =
        "Reason " + (reasonIndex+1) + " / " + reasons.length;

        document.getElementById("reasonText").innerHTML =
        reasons[reasonIndex];

        reasonIndex++;

    }
    else{

        document.getElementById("reasonsPage").classList.add("hidden");

        document.getElementById("wheelPage").classList.remove("hidden");

    }

}

function nextReason(){

    if(reasonIndex < reasons.length){

        document.getElementById("reasonCount").innerHTML =
        "Reason " + (reasonIndex + 1) + " / " + reasons.length;

        document.getElementById("reasonText").innerHTML =
        reasons[reasonIndex];

        reasonIndex++;

    }else{

        document.getElementById("reasonsPage").classList.add("hidden");

        document.getElementById("wheelPage").classList.remove("hidden");

    }

}
const rewards=[

"🤗 Unlimited Hugs",

"🍫 Chocolate Date",

"🎬 Movie Night",

"🚗 Long Drive",

"🌹 One Beautiful Rose",

"❤️ One Wish Coupon",

"☕ Coffee Date",

"🍕 Pizza Date",

"💌 Secret Love Letter",

"🌙 Midnight Call"

];

function spinWheel(){

document.getElementById("wheel").classList.add("spin");

const prize = rewards[Math.floor(Math.random()*rewards.length)];

setTimeout(function(){

document.getElementById("wheelResult").innerHTML =
"🎉 You Won!<br><br>"+prize;

document.getElementById("wheelNext").style.display="inline-block";

},3000);

}

function nextPromise(){

document.getElementById("wheelPage").classList.add("hidden");

document.getElementById("promisePage").classList.remove("hidden");

nextPromiseItem();

}
const promises=[

"I promise to always respect you ❤️",

"I promise to support your dreams 🌸",

"I promise to stand by you in difficult times 🤝",

"I promise to make you smile whenever I can 😊",

"I promise to always listen to you 👂",

"I promise to never stop appreciating you 💖",

"I promise to celebrate your successes 🎉",

"I promise to encourage you every day 🌟",

"I promise to be honest with you 🤍",

"I promise to care for you with kindness 🌹",

"I promise to create beautiful memories together 📸",

"I promise to value your feelings 💕",

"I promise to keep learning and growing 🌱",

"I promise to be grateful for every moment 🌈",

"And most importantly... I promise to always wish for your happiness ❤️"

];

let promiseIndex=0;

function nextPromiseItem(){

if(promiseIndex < promises.length){

document.getElementById("promiseCount").innerHTML=
"Promise "+(promiseIndex+1)+" / "+promises.length;

document.getElementById("promiseText").innerHTML=
promises[promiseIndex];

promiseIndex++;

}else{

document.getElementById("promisePage").classList.add("hidden");

document.getElementById("finalPage").classList.remove("hidden");

}

}
function celebrate(){

for(let i=0;i<60;i++){

setTimeout(()=>{

const f=document.createElement("div");

f.className="firework";

f.innerHTML=["🎆","✨","💖","🌸","🎉"][Math.floor(Math.random()*5)];

f.style.left=Math.random()*100+"vw";

f.style.top=Math.random()*100+"vh";

document.body.appendChild(f);

setTimeout(()=>{

f.remove();

},2000);

},i*80);

}

setTimeout(()=>{

alert(`❤️ Thank you for completing Love Quest ❤️

Happy Girlfriend's Day, Muddu!

May your smile always shine.

Forever and Always,

❤️ Your Forever Person ❤️`);

},5200);

}
