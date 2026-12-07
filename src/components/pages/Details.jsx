import { useParams, useNavigate } from "react-router"
import { useState, useEffect } from "react"
import loader from "../../assets/loading.gif"

export default function Details() {

    const { id } = useParams()
    const [product, setProduct] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        async function fetchSingleProduct() {
            setIsLoading(true)
            await new Promise((resolve) => {    //virtual delay from fetching
                setTimeout(resolve, 1000)
            })
            try {
                const response = await fetch(`https://dummyjson.com/products/${id}`)
                if (!response.ok) {
                    if (response.status === 404) navigate('/products')  //check the id (if it doesn't exist return to the product page or if the error is not 404 throw an error)
                    else throw new Error('Error fetching the products. Please retry later')
                }

                const data = await response.json()
                setProduct(data)
            }
            catch (e) {
                console.log(e.message)
            }
            finally {
                setIsLoading(false)
            }
        }
        fetchSingleProduct()
    }, [id, navigate])

    return (
        <div>
            {isLoading && <img src={loader} alt="..." className="mx-auto m-5" />}
            <div className={isLoading ? "invisible" : "visible"}>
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