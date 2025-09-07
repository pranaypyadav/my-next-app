
const SlowComponent2s = async () => {
    const response = await fetch("https://procodrr.vercel.app/?sleep=2000")
    const data = await response.json()
    console.log(data)
    return (
        <div>{JSON.stringify(data)}</div>
    )
}

export default SlowComponent2s