import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "../src/index.css"
import Timer from './Components/Timer'

function App() {

  return (
    <>
      <div className='max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center'>
        <Timer />
      </div>
    </>
  )
}



export default App