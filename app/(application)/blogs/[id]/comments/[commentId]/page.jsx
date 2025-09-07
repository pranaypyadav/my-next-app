
const page = async ({ params }) => {
    const { id, commentId } = await params
    return (
        <div>
            <p>Comment of <b>{id}</b> and comment id <b>{commentId}</b> </p>
        </div>
    )
}

export default page