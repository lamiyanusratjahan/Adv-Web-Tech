import type { experienceObj } from "../Pages//Home";
import '../App.css'


interface experienceProps {
    obj: experienceObj
}

export default function Experience({ obj }: experienceProps) {

    return (
        <section className="mySection">
            <h2>Experience</h2>

            <div className="myCard">
                <h3>{obj.role}, {obj.org}</h3>
                <p>{obj.period}</p>
                <ul>
                    {
                        obj.points.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))
                    }
                </ul>
            </div>
        </section>
    );
}