import React, { useState } from 'react'
import DisplayCount from './DisplayCount'
import { countContext } from './context/CountContext'


const App = () => {
  const [count, setCount] =useState(0)

  return (
    <div>
      <h1>Counter App</h1>
      <countContext.Provider value={{count, setCount}}>
      <DisplayCount />
      </countContext.Provider>
    </div>
  )
}

export default App