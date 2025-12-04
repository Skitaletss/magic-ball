import React from 'react'

interface AnswerProps {
  answer: string
}

const Answer: React.FC<AnswerProps> = ({ answer }) => {
  return (
    <div className="answer-section">
      <h2>Магічний Шар</h2>
      
      <div className="magic-ball">
        <div className="ball-image">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Magic8ball.jpg/330px-Magic8ball.jpg" 
            alt="Magic 8 Ball"
          />
        </div>
        
        <div className="ball-answer">
          {answer ? (
            <p className="answer-text">{answer}</p>
          ) : (
            <p className="no-answer">?</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Answer
