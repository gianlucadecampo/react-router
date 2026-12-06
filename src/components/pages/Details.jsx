import { useParams } from "react-router"
import { useState, useEffect } from "react"

export default function Details() {

    const { id } = useParams()
    const [product, setProduct] = useState({})

    useEffect(() => {
        async function fetchSingleProduct() {
            try {
                const response = await fetch(`https://dummyjson.com/products/${id}`)
                if (!response.ok) throw new Error('Error fetching the post!')
                else {
                    const data = await response.json()
                    setProduct(data)
                }
            }
            catch (e) {
                console.log(e.message)
            }
        }
        fetchSingleProduct()
    }, [id])

    return (
        <div>
            <div>
                <h1 className="text-center font-bold text-cyan-600 underline text-3xl">{product.title}</h1>
                <img src={product.thumbnail} alt="..." className="mx-auto mt-3" />
                <div className="flex flex-col gap-2 m-5">
                    <h2>Category: {product.category}</h2>
                    <p> Description: {product.description}</p>
                    <p className="border-2 p-2 w-fit">${product.price}</p>
                    <p>Brand: {product.brand}</p>
                    <p>Warranty info: <span className="text-red-500 font-extrabold">{product.warrantyInformation}</span></p>
                </div>
            </div>
        </div>
    )
}