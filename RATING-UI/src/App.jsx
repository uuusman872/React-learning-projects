import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "../src/index.css"


function App() {
  const inputRef = useRef(null)
  console.log(inputRef)

  const submit = () => {
    inputRef.current.focus()
    inputRef.current.placeholder = ''
    inputRef.current.blur();
  }

  return (
    <>
      <div className='max-w-md mx-auto mt-10 p-6 bg-gray-100
      rounded-lg shadow-lg text-center'>
        <h2 className='text-2xl font-bold mb-4'>useRef Example</h2>
        <input type="text" ref={inputRef} placeholder='Type Something' className='w-full p-2 border rounded-lg' />
        <button className='mt-2 bg-blue-500 text-white
        px-4 py-2 rounded hover: bg-blue-600'
        onClick={submit}>Submit</button>
      </div>
    </>
  )
}

export default App