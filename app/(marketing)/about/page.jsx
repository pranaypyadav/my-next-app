"use client"

import Header from "@/app/_components/Header"
import { useState } from "react"




// export const metadata = {
//     title: "About"
// }

const About = () => {

    const [friuts, setFruits] = useState(["Mango", "Grapes", "Apples"])

    return (
        <div>
            <Header></Header>
            <h2> Welcome to About page
            </h2>
            {friuts.map((fr) => <p key={fr}>{fr}</p>)}
            <button onClick={() => setFruits(null)}>Click me </button>
        </div>
    )
}

export default About
