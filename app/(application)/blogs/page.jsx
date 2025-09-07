

import Link from "next/link"
import Views from '../../_components/view'
import Comments from "../../_components/comments"
import Likes from "../../_components/Likes"
import Button from "../../_components/Button"

export const dynamic = "force-dynamic"

const Home = (props) => {
    console.log("Blogs page")


    const randomNumber = Math.random()
    console.log(randomNumber)


    if (randomNumber > 0.5) {
        throw new Error("Error occured")
    }
    return (
        <div>
            <h1>In Blogs</h1>
            <Button></Button>
            <ol>
                <Link href="/blogs/1">Blog 1</Link> <br />
                <Link href="/blogs/2"> Blog 2</Link> <br />
                <Link href="/blogs/3"> Blog 3</Link> <br />
            </ol>
            <Likes></Likes>
            <Comments></Comments>
            <Views></Views>
        </div>
    )
}

export default Home
