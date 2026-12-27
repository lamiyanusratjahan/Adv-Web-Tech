import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"

export const instant = false

export default async function ProductDetails({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params

    const product = products.find((p) => p.id === Number(id))

    if (!product) {
        notFound()
    }

    return (
        <>
            <h2>{product.name}</h2>
            <p>Id: {product.id}</p>
            <p>Description: {(product.description) ? (product.description) : ("No description")}</p>
            <p>Price: {product.price} Tk</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {(product.isActive) ? ("Active") : ("Inactive")}</p>
            <p>Created at: {product.createdAt}</p>
            <p>Updated at: {product.updatedAt}</p>
            <Link href="/products">Back to products</Link>
        </>
    )
}