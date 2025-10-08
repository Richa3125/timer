import { useState } from 'react'
import "./Timer.css"
import './App.css'
import Timer from './Timer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Timer/>
    </>
  )
}

export default App
