// "use client"
import Link from "next/link"
import Test from "../_components/test"
import ComponeentsPage from "../_components/page"


export default function Home() {

  // const randomNumber = Math.random()
  // console.log(randomNumber)

  // if (randomNumber > 0.5) {
  //   throw new Error("Error occured")
  // }

  return (
    <>
      <h1>Technical Agency</h1>
      <p><Link href="/blogs">Blogs</Link></p>
      <p><Link href="/about">About</Link></p>
      <p><Link href="/services">Services</Link></p>
      <p><Link href="/files">Files</Link></p>
      <Test></Test>
      <ComponeentsPage></ComponeentsPage>
    </>
  )
}