import Link from "next/link"
import { Product } from "@/types/product"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className={styles.card}>
            <h3 className={styles.name}>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: {product.price} Tk</p>
            <p>Stock: {product.stock}</p>
            <p>{(product.description) ? (product.description) : ("No description")}</p>
            <p>{(product.isActive) ? ("Active") : ("Inactive")}</p>
            <Link href={`/products/${product.id}`} className={styles.link}>View details</Link>
        </div>
    )
}