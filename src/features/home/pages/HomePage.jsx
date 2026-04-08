import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getHomeProduct } from '../services/HomeProductApi'
import ProductRow from '../components/ProductRow'

export default function HomePage() {
    const productData = async () => {
        const res = await getHomeProduct()
        return res.data
    }
    const { data, error, isError, isLoading } = useQuery({
        queryKey: ["products"],
        queryFn: productData
    })
    console.log(data);

    return (
        <div>
            <h1>home</h1>
            {/* 🔥 Hero Section */}
            <div className="bg-dark text-white text-center p-5">
                <h1 className="fw-bold">Welcome to ShopEase</h1>
                <p>Your one-stop shop for amazing products</p>
                <button className="btn btn-primary mt-3">Shop Now</button>
            </div>

            {/* 🛍️ Featured Products */}
            <div className="container my-5">
                <h2 className="text-center mb-4">Featured Products</h2>

                <div className="row">

                    {/* Product 1 */}
                    {
                        isLoading
                        ?
                        <p>Loading....</p>
                        :
                        isError
                        ?
                        <p>{error.message}</p>
                        :
                        data?.products?.map((value, index) => <ProductRow value={value} key={index} />)
                    }




                </div>
            </div>


        </div>
    )
}
