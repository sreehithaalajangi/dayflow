import {format, parseISO,isBefore} from "date-fns";
import { CalendarClock,Pencil,Trash2 } from "lucide-react";
function UpcomingDeadlines({tasks,onEditTask,onDeleteTask}){
    const today = format(new Date(), "yyyy-MM-dd");
    const pendingTasks =  tasks.filter((task) => task.status !== "done")
    .sort((a,b) =>(a.deadlineDate || a.date).localeCompare(
        b.deadlineDate || b.date
    ));
    const overdueTasks = pendingTasks.filter((task) =>
    isBefore(
        parseISO(task.deadlineDate || task.date),
        parseISO(today)
    )
);
const todayTasks = pendingTasks.filter((task) => 
    (task.deadlineDate || task.date) === today);
const upcomingTasks = pendingTasks.filter((task) => 
    (task.deadlineDate || task.date) > today);
const renderTask = (task) => (
    <div className="deadline-task-card" key={task.id}>
        <div className="deadline-task-info">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span>
                <CalendarClock size={14} />
                {task.deadlineDate || task.date}
            </span>
        </div>
        <div className="deadline-task-actions">
            <button type="button"
            onClick={() => onEditTask(task)}
            aria-label="Edit task">
                <Pencil size={15} />
            </button>
            <button type ="button"
            onClick={() => onDeleteTask(task.id)}
            aria-label="Delete task">
                 <Trash2 size={15} />
            </button>
        </div>
    </div>
);
const renderSection = (title,sectionTasks,className) => (
    <section className="deadline-section">
        <div className="deadline-section-heading">
            <h2>{title}</h2>
            <span className={className}>{sectionTasks.length}</span>
        </div>
        {sectionTasks.length > 0 ? (
            sectionTasks.map(renderTask) ) : (
                <p className="deadline-empty">No tasks in this section</p>
            )}
    </section>
);
return (
    <main className="deadlines-page">
        <div className="deadlines-heading">
            <p>YOUR WORKSPACE</p>
            <h1>Upcoming Deadlines</h1>
            <span>Keep track of your tasks and stay on schedule.</span>
        </div>
        <div className="deadline-summary">
            <div>
                <h3>{overdueTasks.length}</h3>
                <p>Overdue</p>
            </div>
            <div>
                <h3>{todayTasks.length}</h3>
                <p>Due Today</p>
            </div>
            <div>
                <h3>{upcomingTasks.length}</h3>
                <p>Upcoming</p>
            </div>
        </div>
        {renderSection("Overdue Tasks", overdueTasks, "overdue-count")}
        {renderSection("Due Today", todayTasks, "today-count")}
        {renderSection("Upcoming Tasks", upcomingTasks, "upcoming-count")}
    </main>
);
}
export default UpcomingDeadlines;