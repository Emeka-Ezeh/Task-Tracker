import { useState  } from 'react';

function AddTaskForm({ onAdd }) {
    const [ input, setInput ] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(input.trim()){
            onAdd(input.trim());
            setInput('');
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <input
            text="text"
            placeholder="Enter a task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Add Task</button>
        </form>
    )
}

export default AddTaskForm;