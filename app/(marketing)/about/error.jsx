"use client"

const ClientError = ({ error, reset }) => {
    console.dir(error)
    return (
        <div>
            <p>Something went wrong in Client Side</p>

            <button onClick={() => {
                reset()
            }}>
                Reset Page
            </button>
        </div>
    )
}

export default ClientError