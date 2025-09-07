
// Generating metadata for better seo purpose

export async function generateMetadata({ params }) {
    const { id } = await params
    return {
        title: `Blogs ${id}`
    }
}





// Prevents from generating new dynamic pages at runtime 
export const dynamicParams = false


// Incremental Static Regeneration
export const revalidate = false



// Static Site Generation (SSG)

// export async function generateStaticParams() {
//     const response = await fetch('https://dummyjson.com/todos');
//     const data = await response.json();
//     return data.todos.map(({ id: todoID }) => ({ id: `${todoID}` }));
// }



const Blog1 = async ({ params }) => {

    const { id } = await params
    console.log("Dynmaic  Blog Id  :", id)

    // const randomNumber = Math.random()
    // console.log(randomNumber)

    // if (randomNumber > 0.5) {
    //     throw new Error("Error occured")
    // }


    return (
        <div>
            <h1>{id}</h1>
            <h3>Date:{new Date().toLocaleString()}</h3>
        </div>
    )
}

export default Blog1


