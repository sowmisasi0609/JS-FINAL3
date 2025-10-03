export class Question {
  constructor(question, options, answer) {
    this.question = question;
    this.options = options;
    this.answer = answer;
  }

  isCorrect(selectedOption) {
    return selectedOption === this.answer;
  }
}

export class Quiz {
  constructor(questions) {
    this.questions = questions;
    this.currentIndex = 0;
    this.score = 0;
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  answerQuestion(option) {
    if (this.getCurrentQuestion().isCorrect(option)) {
      this.score++;
    }
    this.currentIndex++;
  }

  isFinished() {
    return this.currentIndex >= this.questions.length;
  }
}

