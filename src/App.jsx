import { useState } from 'react'
import RoleSelect from './components/RoleSelect'
import QuestionCard from './components/QuestionCard'
import { ROLES, getShuffledQuestions } from './data/questions'
import './App.css'

export default function App() {
  const [roleKey, setRoleKey] = useState(null)
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  function startRole(key) {
    setRoleKey(key)
    setQuestions(getShuffledQuestions(key))
    setIndex(0)
    setRevealed(false)
  }

  function handleNext() {
    setIndex((i) => Math.min(i + 1, questions.length - 1))
    setRevealed(false)
  }

  function handlePrev() {
    setIndex((i) => Math.max(i - 1, 0))
    setRevealed(false)
  }

  function handleShuffle() {
    setQuestions(getShuffledQuestions(roleKey))
    setIndex(0)
    setRevealed(false)
  }

  function handleChangeRole() {
    setRoleKey(null)
    setQuestions([])
    setIndex(0)
    setRevealed(false)
  }

  const role = ROLES.find((r) => r.key === roleKey)

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__eyebrow">AI INTERVIEW QUESTION GENERATOR</div>
        <h1 className="app-header__title">Prompted</h1>
        <p className="app-header__subtitle">
          Pick a track, work through one question at a time, and flip the card whenever
          you're ready to check yourself.
        </p>
      </header>

      <main className="app-main">
        {!role ? (
          <RoleSelect onSelect={startRole} />
        ) : (
          <>
            <div className="session-bar">
              <div className="session-bar__role">
                <span className="session-bar__eyebrow">Track</span>
                <span className="session-bar__label">{role.label}</span>
              </div>
              <div className="session-bar__actions">
                <button className="text-button" onClick={handleShuffle}>Shuffle new set</button>
                <button className="text-button" onClick={handleChangeRole}>Change track</button>
              </div>
            </div>

            <QuestionCard
              item={questions[index]}
              index={index}
              total={questions.length}
              revealed={revealed}
              onReveal={() => setRevealed(true)}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        Questions are served from a curated bank, shuffled each session — fully client-side.
      </footer>
    </div>
  )
}