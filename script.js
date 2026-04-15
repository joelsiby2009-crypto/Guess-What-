let score = 0
let target = 7
let timer
let timeLeft = 60

const words = {
random:["party","pizza","rain","school","holiday"],
movies:["avatar","titanic","batman"],
songs:["shape of you","blinding lights"],
brands:["nike","apple","adidas"],
countries:["india","japan","brazil"],
dictionary:["serendipity","ephemeral","obfuscate"]
}

function startGame(){

document.getElementById("setup").style.display="none"
document.getElementById("game").style.display="block"

createScale()

let genre=document.getElementById("genre").value
let list=words[genre]

let word=list[Math.floor(Math.random()*list.length)]

document.getElementById("wordBox").innerText="Hint word: "+word

target=Math.floor(Math.random()*15)

startTimer()

}

function createScale(){

let scale=document.getElementById("scale")

for(let i=0;i<=14;i++){

let block=document.createElement("div")

block.className="phBlock"

block.style.background=`hsl(${i*20},70%,60%)`

block.onclick=()=>guess(i)

scale.appendChild(block)

}

}

function guess(val){

let diff=Math.abs(val-target)

let pts=0

if(diff==0) pts=100
else if(diff==1) pts=75
else if(diff==2) pts=50
else if(diff==3) pts=25
else pts=0

score+=pts

document.getElementById("score").innerText="Score: "+score

alert("Target: "+target+" | You picked: "+val+" | +"+pts+" points")

}

function startTimer(){

timer=setInterval(()=>{

timeLeft--

document.getElementById("timer").innerText=timeLeft

if(timeLeft<=0){

clearInterval(timer)

score-=25

alert("Time up! -25 points")

}

},1000)

}

function sendHint(){

let input=document.getElementById("chatInput")

let msg=input.value

let box=document.getElementById("messages")

box.innerHTML+="<p>"+msg+"</p>"

input.value=""

}