import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "../src/index.css"
import { useEffect, useState } from 'react'
import HomePage from './pages/Home'
import {Routes, Route} from "react-router"
import AboutPage from './pages/About'
import Header from './components/Header'
import NotFoundPage from './pages/NotFoundPage'
import CoinsDetails from './pages/CoinsDetails'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [coins, setConis] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [sortBy, setSortBy] = useState('market_cap_desc')

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        // await new Promise(resolve=> setTimeout(resolve, 2000)); 
        const res = await fetch(`${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`);
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json()
        console.log(data)
        setConis(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCoin()
  }, [limit])

  return (
    <>
    <Header />
      <Routes>
          <Route
            path="/"
            element={
              <HomePage
                coins={coins}
                filter={filter}
                setFilter={setFilter}
                limit={limit}
                setLimit={setLimit}
                sortBy={sortBy}
                setSortBy={setSortBy}
                loading={loading}
                error={error}
              />
            }
          />
          <Route path="/about" element={
            <AboutPage />
          } />
          <Route path="/coin/:id" element={
            <CoinsDetails />
          } />
          <Route path='*' element={<NotFoundPage />} /> 
      </Routes>
    </>
  )
}


export default App