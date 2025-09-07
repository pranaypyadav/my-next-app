"use client"

import React, { useState } from 'react'
const Likes = () => {
    const [likesCount, setLikesCount] = useState(0)
    console.log(likesCount)
    return (
        <div onClick={() => setLikesCount((prevValue) => prevValue + 1)}>
            <h2>{likesCount} Likes
            </h2>
        </div>
    )
}
export default Likes