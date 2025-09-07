"use client"



// Data fetching in CLient components

import { useEffect, useState } from "react"
const Posts = () => {
    const [posts, setPosts] = useState()
    useEffect(() => {
        async function fetchPosts() {
            const response = await fetch('https://dummyjson.com/posts')
            const data = await response.json()
            setPosts(data?.posts)
            console.log(data)
        }
        fetchPosts()
    }, [])
    return (
        <div className="post-container">
            {
                posts && posts.map(({ id, title, body }) => {
                    return (
                        <div key={id} className="post-card">
                            <h2>{title}</h2>
                            <p>{body}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Posts

