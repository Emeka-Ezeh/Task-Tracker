function TaskItem({ task, onToggle}){
    return (
        <li
        onClick={() => onToggle(task.id)}
        style={{
        textDecoration: task.completed ? 'line-through' : 'none',
        color: task.completed ? '#888' : '#000',
        cursor: 'pointer',
        padding: '0.5rem 0',
      }}
    >
        {task.text}
    </li>
    )
}

export default TaskItem;