
const TodoItems = async () => {
    const response = await fetch('https://dummyjson.com/todos')
    const { todos } = await response.json()
    console.log(todos)

    return (
        <div>
            {
                todos.map(({ id, completed, todo }) => {
                    return (
                        <div key={id} className="todo-item">
                            <input type="checkbox" name="" id="" checked={completed} readOnly />
                            <p>{todo}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default TodoItems