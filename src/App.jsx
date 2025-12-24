import { useState } from 'react'
import NoteTaker from './components/NoteTaker'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <NoteTaker/>
      </div>
      
    </>
  )
}

export default App
