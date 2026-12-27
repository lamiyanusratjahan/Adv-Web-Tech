import type { educationObj } from "../Pages//Home";
import '../App.css'


interface educationProps {
    eduArr: educationObj[]
}

export default function Education({ eduArr }: educationProps) {

    return (
        <section className="mySection">
            <h2>Education</h2>

            {
                eduArr.map((e, index) => (
                    <div className="myCard" key={index}>
                        <h3>{e.degree}</h3>
                        <p>{e.school}</p>
                        <p>{e.period} | {e.score}</p>
                    </div>
                ))
            }
        </section>
    );
}