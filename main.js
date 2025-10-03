import { localQuestions } from './questions.js';
import { Quiz, Question } from './quiz.js';
import { renderQuestion } from './ui.js';

async function initQuiz() {
  let questionsData;

  try {
    const response = await fetch('https://example.com/api/quiz'); // Replace with real API
    if(!response.ok) throw new Error('API Error');
    questionsData = await response.json();
  } catch (error) {
    console.warn('API failed, loading local questions', error);
    questionsData = localQuestions;
  }

  const questions = questionsData.map(q => new Question(q.question, q.options, q.answer));
  const quiz = new Quiz(questions);

  // Restore progress from sessionStorage
  const saved = JSON.parse(sessionStorage.getItem('quizProgress'));
  if (saved) {
    quiz.currentIndex = saved.currentIndex;
    quiz.score = saved.score;
  }

  renderQuestion(quiz);
  startTimer(30, quiz);
}

function startTimer(seconds, quiz) {
  const timerEl = document.getElementById('timer');
  let timeLeft = seconds;

  const timer = setInterval(() => {
    timerEl.textContent = `Time Left: ${timeLeft}s`;
    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(timer);
      alert('Time up!');
      renderQuestion(quiz);
    }
  }, 1000);
}

initQuiz();
