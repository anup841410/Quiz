 const questions = [
    {
        question :'What is JavaScript primarily used for?',
        answers: [
            
            {Text: 'Database management', correct: false},
            {Text: 'Server configuration', correct: false},
            {Text: 'Client-side scripting', correct: true},
            {Text: '. Operating system development', correct: false}, 
            
        ]
    },
    {
        question :'Which of the following is NOT a JavaScript framework/library?',
        answers: [
            
            {Text: 'React', correct: false},
            {Text: '. Angular', correct: false},
            {Text: 'Vue', correct: false},
            {Text: 'Django', correct: true}, 
            
        ]
    },
    {
        question :'Which HTML tag is used to write JavaScript code?',
        answers: [
            
            {Text: '<js>', correct: false},
            {Text: '<javascript>', correct: false},
            {Text: '<script>', correct: true},
            {Text: '<code>', correct: false}, 
            
        ]
    },
    {
        question :'Which is largest animal in the world?',
        answers: [
            
            {Text: 'Shark', correct: false},
            {Text: 'Elephant', correct: false},
            {Text: 'Blue Whale', correct: true},
            {Text: 'Horse', correct: false}, 
            
        ]
    },
    {
        question :'Which keyword is used to declare a variable in JavaScript?',
        answers: [
            
            {Text: 'int', correct: false},
            {Text: 'var', correct: true},
            {Text: 'string', correct: false},
            {Text: 'value', correct: false}, 
            
        ]
    },
    {
        question :'What is the output of typeof null?',
        answers: [
            
            {Text: 'null', correct: false},
            {Text: 'object', correct: true},
            {Text: 'undefined', correct: false},
            {Text: 'string', correct: false}, 
            
        ]
    },

     {
        question :'What is the difference between == and === in JavaScript?',
        answers: [
            
            {Text: 'There is no difference', correct: false},
            {Text: '=== checks both value and type', correct: true},
            {Text: '== is faster', correct: false},
            {Text: '=== works only with numbers', correct: false}, 
            
        ]
    },
 ];

 const questionElement = document.getElementById('question');
 const answerButtons = document.getElementById('answer-buttons');
 const nextButton = document.getElementById('next-btn');

 let currentQuestionIndex = 0;
 let score = 0;
  
function startQuiz(){
    currentQuestionIndex =0;
    score = 0;
    nextButton.innerHTML = 'Next';
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[ currentQuestionIndex];
    let questionNo = currentQuestionIndex +1;
    questionElement.innerHTML = questionNo + '. ' + currentQuestion.question;

    currentQuestion.answers.forEach( answer => {
        const button = document.createElement('button');
        button.innerHTML = answer.Text;
        button.classList.add('btn');
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);

    });
}

function resetState(){
    nextButton.style.display = 'none';
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
       
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
  
    nextButton.style.display = "block";
    
}

function showScore(){
    resetState();
 
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;  
    nextButton.innerHTML ="Play Again";
    nextButton.style.display = "block"
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex <  questions.length){
        showQuestion();

    }else{
        showScore();
    }
}

nextButton.addEventListener("click" , ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
 
 startQuiz();