
import React, { useCallback, useState } from 'react';
import QUESTIONS from '../questions';
import quizCompleted from '../assets/quiz-logo.png';
import Timer from './Timer';

export default function Quiz() {
  const [answers, setAnswers] = useState([]);
  const [answerState, setAnswerState] = useState('');
  const activeQuestionIndex = answerState == '' ? answers.length : answers.length - 1;
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  const handleSelectAnswer = useCallback(function handleSelectAnswer(answer) {
    setAnswerState('answered');
    setAnswers((prevAnswers) => [...prevAnswers, answer]);

    setTimeout(() => {
      if (answer == QUESTIONS[activeQuestionIndex].answers[0]) {
        setAnswerState('correct')
      } else {
        setAnswerState('wrong')
      }
      setTimeout(() => {
        setAnswerState('');
      }, 2000)
    }, 1000);

  }, [activeQuestionIndex]);

  const handleSkipAnswer = useCallback(() => {
    handleSelectAnswer(null)
  }, [handleSelectAnswer]);

  if (quizIsComplete) {
    return (
      <div id="summary">
        <img src={quizCompleted} alt="quizCompleted" />
        <h2>Quiz Completed!</h2>
      </div>
    )
  }

  const shuffledAnswers = [...QUESTIONS[activeQuestionIndex].answers];
  shuffledAnswers.sort(() => Math.random() - 0.5);

  return (
    <div id="quiz">
      <div id="question">

        <Timer
          key={activeQuestionIndex} // provided key for unmount and remount Timer component when the value changes
          timeout={10000}
          onTimeout={handleSkipAnswer}
        />

        <h2>{QUESTIONS[activeQuestionIndex].text}</h2>
        <ul id="answers">
          {
            shuffledAnswers.map((answer) => {
              const isSlected = answers[answers.length - 1] === answer;
              let cssClass = ''
              if (answerState == 'answered' && isSlected) {
                cssClass = 'selected'
              }
              if ((answerState == 'correct' || answerState == 'wrong') && isSlected) {
                cssClass = answerState;
              }
              return <li key={answer} className='answer'>
                <button className={cssClass} onClick={() => handleSelectAnswer(answer)}>
                  {answer}
                </button>
              </li>
            })}
        </ul>
      </div>
    </div>


  )
}

