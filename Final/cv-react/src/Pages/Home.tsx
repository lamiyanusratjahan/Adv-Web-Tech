import Header from "../Components/Header.tsx"
import Objective from "../Components/Objectives.tsx";
import Education from "../Components/Education.tsx";
import Skills from "../Components/Skills.tsx";
import Projects from "../Components/Projects.tsx";
import Experience from "../Components/Experiences.tsx";
import Leadership from "../Components/Leadership.tsx";
import Certifications from "../Components/Certificates.tsx";
import Footer from "../Components/Footer.tsx";



export type educationObj = {

    degree: string,
    school: string,
    period: string,
    score: string
}

export type skillObj = {

    group: string,
    items: string[]
}

export type projectObj = {

    title: string,
    tech: string,
    points: string[]
}

export type experienceObj = {

    role: string,
    org: string,
    period: string,
    points: string[]
}

export type languageObj = {

    name: string,
    level: string
}

export type referenceObj = {

    name: string,
    role: string,
    org: string,
    email: string
}


const edu1: educationObj = {
    degree: "B.Sc. in Computer Science & Engineering",
    school: "American International University-Bangladesh (AIUB), Dhaka",
    period: "Jan 2023 - Present (expected 2026)",
    score: "CGPA 3.34 / 4.00"
}

const edu2: educationObj = {
    degree: "HSC, Science",
    school: "Govt. Mozahar Uddin Biswas Honours College, Patuakhali",
    period: "2021",
    score: "GPA 4.83 / 5.00"
}

const eduArr: educationObj[] = [edu1, edu2]


const skillArr: skillObj[] = [
    { group: "Languages", items: ["C", "C++", "C#", "Java", "Python"] },
    { group: "Databases", items: ["SQL Server", "MySQL", "Oracle"] },
    { group: "Core CS", items: ["OOP", "Data Structures", "Algorithms", "Software Engineering"] },
    { group: "Data & ML (basic)", items: ["Jupyter Notebook", "Google Colab", "Data Analysis", "Machine Learning"] },
    { group: "Graphics", items: ["OpenGL", "2D Animation", "Rendering (C++)"] },
    { group: "Tools", items: ["Git", "GitHub", "Visual Studio", "VS Code", "CodeBlocks"] },
    { group: "Design & Docs", items: ["LaTeX", "MS Office", "Photoshop", "Illustrator", "Canva"] },
    { group: "Soft Skills", items: ["Communication", "Team Collaboration", "Time Management", "Problem Solving"] }
]


const project1: projectObj = {
    title: "Restaurant Management System (GUI)",
    tech: "Java, Swing, OOP",
    points: [
        "Desktop restaurant app with a Java Swing graphical interface.",
        "Interactive screens for menu display, order placement and billing.",
        "Applied inheritance, encapsulation and polymorphism."
    ]
}

const project2: projectObj = {
    title: "Online Cafe Management System",
    tech: "C#, OOP",
    points: [
        "Built with advanced object-oriented concepts in C#.",
        "Customer ordering, item management, billing and admin modules.",
        "Modular, maintainable architecture."
    ]
}

const project3: projectObj = {
    title: "Animated Day-Evening-Night Transition",
    tech: "C++, OpenGL, CodeBlocks",
    points: [
        "Animated scene with smooth day, evening and night transitions.",
        "OpenGL primitives, transformations and color interpolation.",
        "Time-based rendering using display callbacks."
    ]
}

const projectArr: projectObj[] = [project1, project2, project3]


const experience: experienceObj = {
    role: "Content Writer",
    org: "ESAB AIUB Unit Face, Dhaka",
    period: "Jan 2025 - Present",
    points: [
        "Drafted and published press releases, official communications and event reports with accuracy and clarity.",
        "Boosted community engagement through strategic communication and helped manage event data."
    ]
}


const leadershipArr: string[] = [
    "Secretary of Women's Development, Barishal Students Forum, AIUB (2024)",
    "Volunteer Content Writer, ESAB AIUB Unit Face (Jan 2025 - Present)",
    "Exam Support Volunteer, JLPT, AIUB (2025)",
    "Volunteer, Space Innovation Camp (May 2025)",
    "Participant, Capacity Building Training on Digital Manufacturing (2025)"
]


const certArr: string[] = [
    "IT Essentials: PC Hardware and Software, Cisco Networking Academy (May 2023)",
    "Knowledge in Digital Manufacturing, AIUB-BCU (Dec 2025)",
    "Volunteer Certification, ESAB AIUB Unit Face (2025)"
]





export default function Home() {

    return (
        <div>
            <Header></Header>

            <Objective></Objective>
            <Education eduArr={eduArr}></Education>
            <Skills skillArr={skillArr}></Skills>
            <Projects projectArr={projectArr}></Projects>
            <Experience obj={experience}></Experience>
            <Leadership leadershipArr={leadershipArr}></Leadership>
            <Certifications certArr={certArr}></Certifications>
        

            <Footer></Footer>
        </div >
    );
}