import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "../src/index.css"
import ProductList from './components/ProductList'
import { useProduct } from './context/ProductContext'
import Header from './components/Headers'


function App() {
  const {loading, error} = useProduct()
  return (
    <>
    <Header />
      <div className='min-h-screen bg-gray-100 p-6'>
        <h1 className='text-3xl font-bold mb-6'>🛒 Product Catalog</h1>
        {loading && <p>Loading...</p>}
        {error && <div className='error'>❌ {error}</div>}
        <ProductList />
      </div>
    </>
  )
}


export default App