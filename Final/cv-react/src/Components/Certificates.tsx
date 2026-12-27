import '../App.css'


interface certProps {
    certArr: string[]
}

export default function Certifications({ certArr }: certProps) {

    return (
        <section className="mySection">
            <h2>Certifications</h2>
            <ul>
                {
                    certArr.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))
                }
            </ul>
        </section>
    );
}