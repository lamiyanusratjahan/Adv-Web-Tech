import type { projectObj } from "../Pages//Home";
import '../App.css'


interface projectProps {
    projectArr: projectObj[]
}

export default function Projects({ projectArr }: projectProps) {

    return (
        <section className="mySection">
            <h2>Academic Projects</h2>

            {
                projectArr.map((p, index) => (
                    <div className="myCard" key={index}>
                        <h3>{p.title}</h3>
                        <p className="myTech">{p.tech}</p>
                        <ul>
                            {
                                p.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))
                            }
                        </ul>
                    </div>
                ))
            }
        </section>
    );
}