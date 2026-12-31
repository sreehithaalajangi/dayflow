import {Plus} from "lucide-react";
import TaskCard from "./TaskCard";
function TaskColumn({title,
    tasks,
    color,
    onToggleTask,
    onAddTask,
    onStatusChange,
    onEditTask,
    onDeleteTask}){
    return (
        <div className="task-column">
            <div className="task-column-header">
                <div className="column-title">
                    <span className="column-indicator" style={{backgroundColor: color}}></span>
                    <h3>{title}</h3>
                    <span className="task-count">
                        {tasks.length}
                    </span>
                </div>
                <button className="add-task-button" aria-label="Add task" onClick={onAddTask}>
                    <Plus size={18} />
                </button>
            </div>
            <div className="task-list">
                {tasks.length>0?(tasks.map((task)=>(<TaskCard 
                key={task.id} 
                task={task} 
                onToggleTask={onToggleTask} 
                onStatusChange={onStatusChange} 
                onEditTask={onEditTask} 
                onDeleteTask={onDeleteTask}/>))
                ):(
                <p className="empty-task-message">
                    No tasks here yet.
                </p>
                )}
            </div>
        </div>
    );
}
export default TaskColumn;