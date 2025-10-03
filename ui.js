export function renderQuestion(quiz) {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';

  if (quiz.isFinished()) {
    showResults(quiz);
    return;
  }

  const q = quiz.getCurrentQuestion();
  const questionEl = document.createElement('h2');
  questionEl.textContent = q.question;
  container.appendChild(questionEl);

  const optionsList = document.createElement('ul');
  optionsList.addEventListener('click', (e) => {
    if (e.target && e.target.matches('li.option')) {
      quiz.answerQuestion(e.target.textContent);
      sessionStorage.setItem('quizProgress', JSON.stringify({
        currentIndex: quiz.currentIndex,
        score: quiz.score
      }));
      renderQuestion(quiz);
    }
  });

  q.options.forEach(option => {
    const li = document.createElement('li');
    li.textContent = option;
    li.classList.add('option');
    optionsList.appendChild(li);
  });

  container.appendChild(optionsList);
}

export function showResults(quiz) {
  const container = document.getElementById('quiz-container');
  container.innerHTML = `<h2>Your Score: ${quiz.score}/${quiz.questions.length}</h2>`;

  const highScore = Math.max(quiz.score, localStorage.getItem('highScore') || 0);
  localStorage.setItem('highScore', highScore);

  const hsEl = document.createElement('p');
  hsEl.textContent = `High Score: ${highScore}`;
  container.appendChild(hsEl);
}
