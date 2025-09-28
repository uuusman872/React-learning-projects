import { useContext } from "react"
import ProductCard from "./ProductCard"
import { ProductContext } from "../context/ProductContext"

const ProductList = ()=> {
    const {products, loading, error} = useContext(ProductContext)
    return <>
        <div className='grid grid-cols-1 sm:grid-cols md:grid-cols-3 gap-6'>
          {products.map((product, index)=> (
            <ProductCard key={index} product={product} />
          ))}
        </div>
    </>
}
export default ProductList