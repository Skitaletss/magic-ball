import React from 'react'

interface QuestionProps {
  question: string
  onQuestionChange: (value: string) => void
  onAsk: () => void
  onReset: () => void
}

const Question: React.FC<QuestionProps> = ({ 
  question, 
  onQuestionChange, 
  onAsk, 
  onReset 
}) => {
  return (
    <div className="question-section">
      <h2>Задай своє питання</h2>
      
      <input 
        type="text" 
        value={question}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onQuestionChange(e.target.value)}
        placeholder="Наприклад: Чи буде гарна погода завтра?"
      />

      <div className="buttons">
        <button onClick={onAsk}>
          Запитати Шар
        </button>
        
        <button onClick={onReset}>
          Очистити
        </button>
      </div>
    </div>
  )
}

export default Question
