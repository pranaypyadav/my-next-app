"use client"

import React from 'react'
import { useNavigate } from 'react-router-dom'

const Button = () => {


    return (
        <button onClick={() => console.log("Button Clicked")}>Click me </button>

    )
}

export default Button