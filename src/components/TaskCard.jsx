import { AlarmClock,Tag,Flag,Pencil,Trash2 } from "lucide-react";
function TaskCard ({task , onToggleTask,onStatusChange,onEditTask,onDeleteTask }){
    return (
        <div className="task-card">
            <div className="task-card-top">
                <span className="task-category">
                    <Tag size={13}/>{task.category}
                </span>
                <span className={`task-priority ${task.priority.toLowerCase()}`}>
                    <Flag size={12} />{task.priority}
                </span>
            </div>
            <div className="task-title-row">
                <input type="checkbox" 
                    className="task-checkbox"
                    checked={task.status === "done"}
                    onChange={()=> onToggleTask(task.id)}
                    aria-label={`complete ${task.title}`} />
                    <h3 className={task.status === "done" ? "completed-task" : ""}>{task.title}</h3>
            </div>
            <p className="task-description">{task.description}</p>
            <div className="task-card-footer">
                <span>
                    <AlarmClock size={14}/>{task.deadlineDate || task.date} 
                </span>
            </div>
            <div className="task-status-contol">
                <label>Move task:</label>
                <select value={task.status}
                    onChange={(event) => onStatusChange(task.id,event.target.value)}>
                        <option value ="todo">To Do</option>
                        <option value ="inprogress">In Progress</option>
                        <option value ="done">Done</option>      
                </select>
                </div>
                <div className="task-actions">
                    <button type="button"
                    className="edit-task-button"
                    onClick={() => onEditTask(task)}>
                        <Pencil size={14} />
                        Edit
                    </button>
                    <button type="button"
                    className="delete-task-button"
                    onClick={() => onDeleteTask(task.id)}>
                        <Trash2 size={14} />
                        Delete
                    </button>
                </div>
            </div>       
    );
}
export default TaskCard;