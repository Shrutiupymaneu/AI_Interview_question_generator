const DIFFICULTY_COLOR = {
  easy: 'var(--green)',
  medium: 'var(--amber)',
  hard: 'var(--rose)',
}

export default function QuestionCard({ item, index, total, revealed, onReveal, onNext, onPrev }) {
  return (
    <div className="session">
      <div className="session__progress">
        <span>Question {index + 1} of {total}</span>
        <span className="session__difficulty" style={{ color: DIFFICULTY_COLOR[item.difficulty] }}>
          {item.difficulty}
        </span>
      </div>

      <div className={`card-stage ${revealed ? 'card-stage--revealed' : ''}`} onClick={() => !revealed && onReveal()}>
        <div className="card-flip">
          <div className="card-face card-face--front">
            <p className="card-face__label">Question</p>
            <p className="card-face__text">{item.question}</p>
            {!revealed && <span className="card-face__hint">Tap to reveal the answer</span>}
          </div>
          <div className="card-face card-face--back">
            <p className="card-face__label">Answer</p>
            <p className="card-face__text card-face__text--answer">{item.answer}</p>
          </div>
        </div>
      </div>

      <div className="session__controls">
        <button className="ghost-button" onClick={onPrev} disabled={index === 0}>
          ← Previous
        </button>
        {!revealed ? (
          <button className="primary-button" onClick={onReveal}>Reveal answer</button>
        ) : (
          <button className="primary-button" onClick={onNext} disabled={index === total - 1}>
            Next question →
          </button>
        )}
      </div>
    </div>
  )
}