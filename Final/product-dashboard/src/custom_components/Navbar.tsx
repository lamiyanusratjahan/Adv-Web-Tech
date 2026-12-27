"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/help", label: "Help" }
]

export default function Navbar() {

    const pathname = usePathname()

    return (
        <nav className="flex gap-4 border-b p-4">
            {
                links.map((l) => (
                    <Link
                        key={l.href}
                        href={l.href}
                        className={(pathname === l.href) ? "font-bold underline" : ""}
                    >
                        {l.label}
                    </Link>
                ))
            }
        </nav>
    )
}