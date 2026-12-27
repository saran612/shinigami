import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container">
      <h1>Shinigami</h1>
      <p className="version">Version 1.0</p>
      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>
          Count: {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> to get started.
        </p>
      </div>
    </main>
  )
}

export default App
