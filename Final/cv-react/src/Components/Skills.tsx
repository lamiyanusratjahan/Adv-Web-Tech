import type { skillObj } from "../Pages//Home";
import './App.css'


interface skillProps {
    skillArr: skillObj[]
}

export default function Skills({ skillArr }: skillProps) {

    return (
        <section className="mySection">
            <h2>Technical Skills</h2>

            {
                skillArr.map((s, index) => (
                    <div key={index}>
                        <h3>{s.group}</h3>
                        {
                            s.items.map((item, i) => (
                                <span className="myChip" key={i}>{item}</span>
                            ))
                        }
                    </div>
                ))
            }
        </section>
    );
}