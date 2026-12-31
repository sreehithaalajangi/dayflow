
import { useState } from "react";
import { Search, Pencil, Trash2, ListChecks } from "lucide-react";
import { format, parseISO } from "date-fns";
function Activities({ tasks, onEditTask, onDeleteTask }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" ||
      task.status === statusFilter;
    const matchesCategory = categoryFilter === "all" ||
      task.category.toLowerCase() === categoryFilter;
    const matchesPriority = priorityFilter === "all" ||
      task.priority.toLowerCase() === priorityFilter;
    return (matchesSearch && matchesStatus && matchesCategory && matchesPriority);
  });
  const getStatusLabel = (status) => {
    if (status === "inprogress") return "In Progress";
    if (status === "done") return "Completed";
    return "To Do";
  };
  return (
    <main className="activities-page">
      <div className="activities-heading">
        <p>YOUR WORKSPACE</p>
        <h1>My Activities</h1>
        <span>All your tasks in one place. Stay organised and focused.</span>
      </div>
      <div className="activities-summary">
        <div>
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>
        <div>
          <h2>{tasks.filter((task) => task.status === "todo").length}</h2>
          <p>To Do</p>
        </div>
        <div>
          <h2>{tasks.filter((task) => task.status === "inprogress").length}</h2>
          <p>In Progress</p>
        </div>
        <div>
          <h2>{tasks.filter((task) => task.status === "done").length}</h2>
          <p>Completed</p>
        </div>
      </div>
      <div className="activities-filters">
        <div className="activities-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search tasks by title..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}/>
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="all">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Completed</option>
        </select>
        <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
          <option value="all">All Categories</option>
          <option value="personal">Personal</option>
          <option value="learning">Learning</option>
          <option value="development">Development</option>
          <option value="project">Project</option>
          <option value="work">Work</option>
        </select>
        <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div className="activities-list">
        <div className="activities-list-heading">
          <h2><ListChecks size={19} /> All Activities</h2>
          <span>{filteredTasks.length} tasks found</span>
        </div>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div className="activity-card" key={task.id}>
              <div className="activity-details">
                <h3>{task.title}</h3>
                <p>{task.description || "No description added."}</p>
                <div className="activity-meta">
                  <span>{task.category}</span>
                  <span>{task.priority} Priority</span>
                  <span>Deadline: {format(parseISO(task.deadlineDate || task.date), "dd MMM yyyy")}</span>
                  <span className={`activity-status ${task.status}`}>{getStatusLabel(task.status)}</span>
                </div>
              </div>
              <div className="activity-actions">
                <button type="button" onClick={() => onEditTask(task)} aria-label="Edit task">
                  <Pencil size={16} />
                </button>
                <button type="button" onClick={() => onDeleteTask(task.id)} aria-label="Delete task">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="activities-empty">
            <h3>No activities found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Activities;
