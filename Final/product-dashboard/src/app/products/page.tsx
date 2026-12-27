import ProductCard from "@/custom_components/ProductCard"
import { products } from "@/data/products"

export default function Products() {
    return (
        <>
            <h2>Product List</h2>

            <div>
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </>
    )
}