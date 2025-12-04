import { useState } from 'react'
import './App.css'
import BallInfo from './components/BallInfo'
import Question from './components/Question'
import Answer from './components/Answer'

function App() {
  // State з масивом відповідей Magic 8 Ball
  const [answers] = useState<string[]>([
    // Позитивні відповіді
    'Так, безумовно',
    'Можеш бути впевнений',
    'Без сумнівів',
    'Так, напевно',
    'Можливо',
    
    // Нейтральні відповіді
    'Спитай пізніше',
    'Краще не казати зараз',
    'Зараз важко відповісти',
    'Зосередься і запитай знову',
    
    // Негативні відповіді
    'Не розраховуй на це',
    'Моя відповідь - ні',
    'За моїми даними - ні',
    'Дуже сумнівно',
    'Навряд чи'
  ])

  // State для питання користувача
  const [question, setQuestion] = useState<string>('')

  // State для відповіді
  const [answer, setAnswer] = useState<string>('')

  // Функція для отримання випадкової відповіді
  const getAnswer = (): void => {
    if (question.trim() === '') {
      alert('Будь ласка, введіть питання!')
      return
    }

    const randomIndex: number = Math.floor(Math.random() * answers.length)
    setAnswer(answers[randomIndex])
  }

  // Функція для очищення
  const reset = (): void => {
    setQuestion('')
    setAnswer('')
  }

  return (
    <div className="App">
      <h1>Магічний Шар Передбачень</h1>
      
      <BallInfo />

      <Question 
        question={question}
        onQuestionChange={setQuestion}
        onAsk={getAnswer}
        onReset={reset}
      />

      <Answer answer={answer} />
    </div>
  )
}

export default App
