"use client"
import { createContext, useContext, useEffect, useState } from "react"


const ThemeContext = createContext()

export function useTheme() {
    return useContext(ThemeContext)
}

const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(true)


    useEffect(() => {
        setIsDark(localStorage.getItem("isDark") === "true")
    }, [])

    useEffect(() => {
        localStorage.setItem("isDark", isDark)
        if (isDark) {
            document.documentElement.classList.add("dark")
        }
        else {
            document.documentElement.classList.remove("dark")
        }
    }, [isDark])

    function toggleTheme() {
        setIsDark((prevToggle) => !prevToggle)
    }

    return <ThemeContext.Provider value={{ isDark, toggleTheme }}>
        {children}
    </ThemeContext.Provider>
}

export default ThemeProvider 