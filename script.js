const quizData = [
{question:"What is HTML?", options:["Markup","Language","Server","DB"], answer:0},
{question:"JS Framework?", options:["React","HTML","CSS","Java"], answer:0},
{question:"CSS tag?", options:["<js>","<style>","<css>","<link>"], answer:1},
{question:"Not language?", options:["Python","Java","HTML","C++"], answer:2}
];

let current = 0;
let answers = Array(quizData.length).fill(null);
let time = 10;
let timer;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

function startTimer(){
    clearInterval(timer);
    time = 10;
    document.getElementById("timer").innerText="Time: "+time;

    timer = setInterval(()=>{
        time--;
        document.getElementById("timer").innerText="Time: "+time;

        if(time===0){
            nextQuestion();
        }
    },1000);
}

function loadQuestion(){
    startTimer();

    const q = quizData[current];
    question.innerText = `Q${current+1}. ${q.question}`;
    options.innerHTML = "";

    q.options.forEach((opt,i)=>{
        let div=document.createElement("div");
        div.className="option";

        // SAFE DISPLAY (fix for <style> issue)
        div.textContent = String.fromCharCode(65+i)+". "+opt;

        if(answers[current]===i){
            div.classList.add("selected");
        }

        div.onclick=()=>{
            answers[current]=i;
            loadQuestion();
        };

        options.appendChild(div);
    });

    if(current===quizData.length-1){
        nextBtn.classList.add("hidden");
        submitBtn.classList.remove("hidden");
    } else {
        nextBtn.classList.remove("hidden");
        submitBtn.classList.add("hidden");
    }
}

function nextQuestion(){
    if(current<quizData.length-1){
        current++;
        loadQuestion();
    } else {
        showResult();
    }
}

nextBtn.onclick=nextQuestion;
submitBtn.onclick=showResult;

function showResult(){
    clearInterval(timer);

    let correct=0, incorrect=0, unanswered=0;

    quizData.forEach((q,i)=>{
        if(answers[i]===null) unanswered++;
        else if(answers[i]===q.answer) correct++;
        else incorrect++;
    });

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    document.getElementById("total").innerText=quizData.length;
    document.getElementById("correct").innerText=correct;
    document.getElementById("incorrect").innerText=incorrect;
    document.getElementById("unanswered").innerText=unanswered;

    new Chart(document.getElementById("chart"), {
        type:'pie',
        data:{
            labels:["Correct","Incorrect","Unanswered"],
            datasets:[{
                data:[correct, incorrect, unanswered]
            }]
        }
    });
}

function restartQuiz(){
    current=0;
    answers=Array(quizData.length).fill(null);

    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    loadQuestion();
}

loadQuestion();