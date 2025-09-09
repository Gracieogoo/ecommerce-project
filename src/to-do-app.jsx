// Importing CSS styles and React hooks
import './App.css'
import { useState, useEffect } from 'react'

const App = () => {
    // State to hold the input value for creating a new task
    const [title, setTitle] = useState("")

    // State to hold the list of tasks (to-do items)
    const [tasks, setTasks] = useState([])

    // State to hold the current value of the search input
    const [search, setSearch] = useState("")

    // Get the stored tasks from localStorage (this runs every time the component renders)
    const storedTasks = window.localStorage.getItem('react-tasks');

    // useEffect runs once when the component mounts to initialize the tasks state
    useEffect(() => {
        // Parse the stored tasks and set them to state if available
        const parsed = JSON.parse(storedTasks)
        if (parsed) {
            setTasks(parsed)
        }
    }, [])

    // Function to create a new task
    const createTask = () => {
        // Prevent creation if the input is empty
        if (title.trim() === "") {
            console.error("Missing required field")
            return
        }

        // Create a new task object with a random id
        const newTask = {
            id: Math.random() * 50000000, // Unique id
            title: title,
            completed: false
        }

        // Push the new task into the existing task list
        tasks.push(newTask)

        // Save updated task list to localStorage
        window.localStorage.setItem('react-tasks', JSON.stringify(tasks))

        // Clear the input field after adding
        setTitle("")
    }

    // Function to delete a task by its ID
    const deleteTask = (taskId) => {
        // Filter out the task to be deleted
        const updatedTasks = tasks.filter(task => task.id !== taskId)

        // Update state and localStorage
        setTasks(updatedTasks)
        window.localStorage.setItem('react-tasks', JSON.stringify(updatedTasks))
    }

    // Function to handle task search
    const searchTasks = (e) => {
        const value = e.target.value // Get the latest value from the input
        setSearch(value) // Update search state

        if (value.trim() !== "") {
            // Filter tasks based on the input search text
            const updatedTasks = JSON.parse(storedTasks)?.filter((task) =>
                task.title.toLowerCase().includes(value.toLowerCase())
            ) || []
            setTasks(updatedTasks) // Update task list with filtered results
        } else {
            // If input is cleared, restore original task list from localStorage
            const parsed = JSON.parse(storedTasks)
            if (parsed) {
                setTasks(parsed)
            }
        }
    }

    const completeTask = (taskId) => {
        const taskToComplete = tasks.find((task) => task.id === taskId)

        const completedTask = { ...taskToComplete, completed: !taskToComplete.completed }
        const updatedTasks = tasks.map((task) => {
            if (task.id === taskId) {
                return completedTask
            }
            return task
        })

        setTasks(updatedTasks)
        window.localStorage.setItem('react-tasks', JSON.stringify(updatedTasks))
    }

  
    return (
        <section className="container">
            <div className="card">
                <h1>To-Do List</h1>

                {/* Search input for filtering tasks */}
                <input
                    type="text"
                    placeholder='Search...'
                    className='search-input'
                    value={search}
                    onChange={searchTasks}
                />

                {/* Input field and button to add a new task */}
                <div className='sec-input'>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task title"
                    />
                    <button
                        onClick={createTask}
                        disabled={title.trim() === ""} // Disable button if title is empty
                    >
                        Add
                    </button>
                </div>

                {/* Display list of tasks */}
                <div>
                    <h3>Task Lists</h3>
                    <div>
                        {tasks.map(task => (
                            <div className='list-item' key={task.id}>
                                <div className='item'>
                                    <input type="checkbox" id={task.id} checked={task.completed} onChange={() => completeTask(task.id)} />
                                    <label htmlFor={task.id} className={`${task.completed ? 'strikethrough' : ''}`}>{task.title}</label>
                                </div>
                                <button onClick={() => deleteTask(task.id)}>Delete</button>
                            </div>
                        ))}

                        {tasks.length === 0 && <p>No tasks found</p>}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default App
