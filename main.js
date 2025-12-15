const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')
const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')
const orderrang=[3,2,1,0]
let currentQuestionIndex;
//let shuffledQuestions;
let score;
const  shuffleQuestions=(array)=>{
    for(let i=array.length-1;i>0;i--){
    
        //get random number :
        let random=Math.floor(Math.random() * (i +1));
        [array[i],array[random]]=[array[random],array[i]];
    
    }
    return array;
    }

startButton.addEventListener('click', startGame)
//اظف له حدث النقر و في نفس الوقت عندما انقر عليه اظف في العداد
nextButton.addEventListener('click', () => {
  currentQuestionIndex++
  setNextQuestion()
})


function startGame() {
    answerButtonsElement.innerHTML=''
  startButton.classList.add('hide')
  //shuffledQuestions = questions.sort(() => Math.random() - .5)
  currentQuestionIndex = 0
  questionContainerElement.classList.remove('hide')
  shuffledQuestions=shuffleQuestions(questions);
  setNextQuestion()
}

function setNextQuestion() {
  resetstate() 
  showQuestion(shuffledQuestions[currentQuestionIndex]);
  //currentQuestionIndex++;
}

function showQuestion(currentquestion) {
  questionElement.innerText = currentquestion.question
  currentquestion.answers.forEach(answer => {
    const button = document.createElement('button')
    button.innerText = answer.text
    button.classList.add('btn')
    if (answer.correct) {
      //اذا كان الزر الجواب صحيح : اضفلي خاصية الصحة كخاصية في الزر
      button.dataset.correct = answer.correct
      console.log('button dataset '+ button.dataset);
      button.dataset.correct
    }
    button.addEventListener('click', selectAnswer)
    answerButtonsElement.appendChild(button)
  })
}



function selectAnswer(e) {
 const selectedButton=e.target 
 const iscorrect=selectedButton.dataset.correct
 if (iscorrect){
  selectedButton.classList.add('correct')
  score++;
 }else{
  selectedButton.classList.add('wrong')
 }
 Array.from(answerButtonsElement.children).forEach(button=>{
  if(button.dataset.correct==='true'){
    button.classList.add('correct')
  }
   button.disabled=true;
 }
 );
 
 if(currentQuestionIndex +1 <4 ){
  //ما دام لم نصل للسؤال الاخير اظهر التالي 
  nextButton.classList.remove('hide');
}else{
  //نحاول اظهار الستارت بوتون
  resetstate()
  questionElement='your score is '+{score}
  startButton.innerHTML='Restart';
  startButton.classList.remove('hide')
  //nextButton.classList.add('hide');
}

}


function resetstate(){
  while(answerButtonsElement.firstChild){
    answerButtonsElement.removeChild(answerButtonsElement.firstChild)
  }
}

function setStatusClass(element, correct) {
  clearStatusClass(element)
  if (correct) {
    element.classList.add('correct')
  } else {
    element.classList.add('wrong')
  }
}

function clearStatusClass(element) {
  element.classList.remove('correct')
  element.classList.remove('wrong')
}


const questions = [
    {
      question: 'What is 2 + 2?',
      answers: [
        { text: '4', correct: true },
        { text: '22', correct: false }
      ]
    },
    {
      question: 'Which of the following is the best framework?',
      answers: [
        { text: 'Angular js', correct: false},
        { text: 'React js', correct: true },
        { text: 'Vue js', correct: false },
        { text: 'Flutter js', correct: false}
      ]
    },
    {
      question: 'What is the fastest backend programming language?',
      answers: [
        { text: 'Go', correct: true },
        { text: 'Java', correct: false },
        { text: 'Node.js', correct: false },
        { text: 'C++', correct: false }
      ]
    },
    {
      question: 'What is 4 * 2?',
      answers: [
        { text: '6', correct: false },
        { text: '8', correct: true }
      ]
    }
  ]



  /*
const selectedButton = e.target
  const correct = selectedButton.dataset.correct
  setStatusClass(document.body, correct)
  Array.from(answerButtonsElement.children).forEach(button => {
    setStatusClass(button, button.dataset.correct)
  })
  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextButton.classList.remove('hide')
  } else {
    startButton.innerText = 'Restart'
    startButton.classList.remove('hide')
  }
  */