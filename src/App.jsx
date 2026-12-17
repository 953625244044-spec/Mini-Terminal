
import { useState } from 'react'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [text, setText] = useState('')

  return (
    <div className="page">

      <h2 className="heading">Mini Terminal</h2>

      {isOpen && (
        <div className="terminal">

          <div className="terminal-header">
            <span>Terminal</span>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <textarea
            placeholder="Type your message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="output">
            <p>{text}</p>
          </div>

        </div>
      )}

      <button
        className="terminal-tab"
        onClick={() => setIsOpen(!isOpen)}
      >
        Terminal
      </button>

    </div>
  )
}

export default App