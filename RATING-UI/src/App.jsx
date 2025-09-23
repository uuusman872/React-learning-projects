import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "../src/index.css"
import { useEffect, useState } from 'react'

const API_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"


function App() {
  const [coins, setConis] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=> {
    fetch(API_URL).then((res)=> {
      if (!res.ok) throw new Error('Faied to fetch data');
      return res.json();
    }).then((data) => {
      console.log(data)
      setConis(data);
      setLoading(false)
    }).catch((err)=> {
      setError(err.message);
      setLoading(false)
    })
  }, [])

  return (
    <>
      <div> Hello World </div>
    </>
  )
}



export default App