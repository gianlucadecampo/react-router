import { useState, useEffect } from "react"

export default function Products() {

    const [product, setProduct] = useState([])

    useEffect(() => {
        async function fetchProducts() {
            const response = await fetch('https://dummyjson.com/products?limit=10')
            const data = await response.json()
            setProduct(data.products)
        }
        fetchProducts()
    }, [])

    return (
        <section>
            <h2 className="text-center text-blue-500 font-semibold text-xl">OUR PRODUCTS</h2>
            <hr className="mx-6 text-blue-800 border-solid border-t-2 mt-2" />
            <div className="grid grid-cols-2 gap-5">
                {
                    product.map(prod => (
                        <div key={prod.id} className="border-4 border-cyan-300 border-solid p-3 m-4">
                            <h3>{prod.title}</h3>
                            <img src={prod.thumbnail} alt={`img prod ${prod.id}`} className="" />
                            <p>{prod.price}</p>
                            <p>{prod.category}</p>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}