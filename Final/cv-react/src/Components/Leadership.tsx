import '../App.css'


interface leadershipProps {
    leadershipArr: string[]
}

export default function Leadership({ leadershipArr }: leadershipProps) {

    return (
        <section className="mySection">
            <h2>Leadership & Volunteer</h2>
            <ul>
                {
                    leadershipArr.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))
                }
            </ul>
        </section>
    );
}