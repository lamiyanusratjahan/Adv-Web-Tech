import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <h2>404 - Not Found</h2>
            <p>Your requested page or product is not found</p>
            <Link href="/">Go to Home</Link>
        </>
    )
}
