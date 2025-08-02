import React, { useState } from 'react'
function TodoList(){

    const [tasks, setTasks] = useState(['Eat breakfast', 'Go to work', 'Go to sleep'])
    const [newTask, setNewTask] = useState("")

    function handleInputChange(e){
        setNewTask(e.target.value)
    }

    function addTask(){
        setTasks([...tasks, newTask])
        setNewTask("")
    }

    function deleteTask(index){
        const Tasks = tasks.filter((_, i) => i !== index)
        setTasks(Tasks)
    }

    function moveTaskUp(index){
        if(index > 0)
        {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
        
    }

    function moveTaskDown(index){
        if(index < tasks.length - 1)
        {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }

    return (
        <div className="to-do-list">
            <h1>To Do List</h1>

            <div>
                <input type="text" 
                placeholder="Add a task" 
                id=""
                value={newTask}
                onChange={handleInputChange} />
            </div>
            <button
            onClick={addTask}
            className="add-button">
                Add
            </button>

            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        <span className="text">{task}</span>
                        <button
                        onClick={() => deleteTask(index)}
                        className="delete-button">
                            Delete
                        </button>
                        <button
                         className="up-button"
                         onClick={() => moveTaskUp(index)}>
                            Up
                        </button>
                        <button
                         className="down-button"
                         onClick={() => moveTaskDown(index)}>
                            Down
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoList