import React from 'react'
import { useContext } from 'react'
import { countContext } from './context/CountContext'


const Button = () => {

    const { setCount } = useContext(countContext)

    function increment(){
        setCount((prev) => + 1);
    }

  return (
    <div>
        <button onClick={increment}>Increment</button>
    </div>
  )
}

export default Button