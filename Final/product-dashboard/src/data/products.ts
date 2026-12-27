import { Product } from "@/types/product"

export const products: Product[] = [
    { id: 1, name: "Pen", description: "Blue pen", price: 10, stock: 100, category: "Stationery", isActive: true, createdAt: "2026-12-01", updatedAt: "2026-12-01" },
    { id: 2, name: "Book", description: "Story book", price: 200, stock: 50, category: "Stationery", isActive: true, createdAt: "2026-12-01", updatedAt: "2026-12-01" },
    { id: 3, name: "Mouse", description: "Wireless mouse", price: 500, stock: 20, category: "Electronics", isActive: true, createdAt: "2026-12-01", updatedAt: "2026-12-01" },
    { id: 4, name: "Keyboard", description: null, price: 1200, stock: 10, category: "Electronics", isActive: true, createdAt: "2026-12-01", updatedAt: "2026-12-01" },
    { id: 5, name: "Shirt", description: "Cotton shirt", price: 800, stock: 30, category: "Clothes", isActive: true, createdAt: "2026-12-01", updatedAt: "2026-12-01" },
    { id: 6, name: "Cap", description: "Black cap", price: 300, stock: 5, category: "Clothes", isActive: false, createdAt: "2026-12-01", updatedAt: "2026-12-01" }
]