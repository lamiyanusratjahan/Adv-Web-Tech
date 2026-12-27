import '../App.css'


export default function Header() {

    function printCv() {
        window.print()
    }

    return (
        <header className="myHeader">
            <h1>Nusrat Jahan Lamiya</h1>
            <p className="mySubtitle">Computer Science & Engineering Student</p>

            <nav>
                <a href="mailto:lamiyanusratjahan11@gmail.com">lamiyanusratjahan11@gmail.com</a>
                <a href="tel:+8801888325763">+880 1888-325763</a>
                <span>Bashundhara R/A, Dhaka-1229, Bangladesh</span>
            </nav>

            <button className="myButton noPrint" onClick={printCv}>Download PDF</button>
        </header>
    )
}