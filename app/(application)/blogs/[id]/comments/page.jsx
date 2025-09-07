
const Comments = async ({ params }) => {
    const { id } = await params
    console.log(id)
    return (
        <div>
            <p> Comments Of :<b>{id}</b></p>
        </div>
    )
}

export default Comments