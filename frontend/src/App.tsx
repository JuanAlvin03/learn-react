import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [flag, setFlag] = useState(true)

  return (
    <>
      <button onClick={() => setFlag(!flag)}>Toggle</button>
      {
        flag ? (
          <h1> test </h1>
        ) : (
          <h1> test2 </h1>
        )
      }
    </>
  )
}

export default App
