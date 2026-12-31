import { useState , useEffect } from "react";
import { format } from "date-fns";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TaskColumn from "./components/TaskColumn";
import AddTaskModal from "./components/AddTaskModal";
import StickyNote from "./components/StickyNote";
import UpcomingDeadlines from "./components/UpcomingDeadlines";
import Planner from "./components/Planner";
import Activities from "./components/Activities";
import Habits from "./components/Habits";
import Settings from "./components/Settings";
import ProjectGuide from "./components/ProjectGuide";

import "./styles/Settings.css";
import "./styles/Habits.css";
import "./styles/Activities.css";
import "./styles/Planner.css";
import "./styles/Dashboard.css";
import "./styles/Navbar.css";
import "./styles/UpcomingDeadlines.css"

const todayDate = format(new Date(), "yyyy-MM-dd");
function App() {
  const [profile, setProfile] = useState(() => {
  const savedProfile = localStorage.getItem("dayflowProfile");
  if (savedProfile){
    return JSON.parse(savedProfile);}
    return { name: "Dayflow User", email: "" };
});
useEffect(() => {
localStorage.setItem("dayflowProfile", JSON.stringify(profile));
}, [profile]);
const handleSaveProfile = (updatedProfile) => {
  setProfile(updatedProfile);
};
const[activePage, setActivePage] = useState("dashboard");
const[isAddTaskOpen,setIsAddTaskOpen] = useState(false);
const[editingTask, setEditingTask] = useState(null);
const [tasks, setTasks] = useState(() => {
const savedTasks = localStorage.getItem("dayflowTasks");
  if(savedTasks) {
    return JSON.parse(savedTasks);
  }
  return [
  {
    id:1,
    title:"Complete React Learning",
    description:"Understand React Hooks and Context API.",
    category:"Learning",
    priority:"High",
    date:todayDate,
    deadlineDate: todayDate,
    status: "todo"  
  },
  {
    id:2,
    title:"Practice JavaScript",
    description:"Practice array methods and functions.",
    category:"Development",
    priority:"Medium",
    date:todayDate,
    deadlineDate: todayDate,
    status: "todo"
    
  },
  {
    id: 3,
    title: "Design Dayflow dashboard",
    description: "Build the dashboard user interface.",
    category: "Project",
    priority: "High",
    date:todayDate,
    deadlineDate: todayDate,
    status: "inprogress"
    
  },
  {
    id:4,
    title:"Morning exercise",
    description:"Complete a 30-minute workout.",
    category:"Personal",
    priority:"Low",
    date:todayDate,
    deadlineDate: todayDate,
    status: "todo"
    
  },
];
});

const[selectedDate, setSelectedDate] = useState(new Date());
const handleAddTask = (newTaskData) => {
  const newTask={
    id: Date.now(), ...newTaskData,status:"todo",
  };
  setTasks((previousTasks) => [
    ...previousTasks,newTask,
  ]);
};
const handleToggleTask = (taskId) => {
  setTasks((previousTasks) => previousTasks.map((task) => {
    if (task.id === taskId) {
      return {
        ...task, status:task.status === "done" ? "todo" : "done"
      };
    }
    return task;
  }));
};
const handleStatusChange = (taskId,newStatus) => {
  setTasks((previousTasks) => previousTasks.map((task)=>task.id === taskId?{...task,status:newStatus} :task));
};
const handleEditTask = (task) => {
  setEditingTask(task);
  setIsAddTaskOpen(true);
};
const handleDeleteTask = (taskId) => {
  const confirmDelete = window.confirm (
    "Are you sure you want to delete this task ?"
  );
  if (confirmDelete) {
    setTasks((previousTasks) => previousTasks.filter((task)=>task.id !== taskId));
  }
};
const handleSaveTask = (taskData) => {
  if (editingTask) {
    setTasks((previousTasks) => previousTasks.map((task)=> task.id === editingTask.id ? {...task, ...taskData} : task));
  }else{
    handleAddTask(taskData);
  }
  setEditingTask(null);
  setIsAddTaskOpen(false);
};
const handleCloseModal = () => {
  setIsAddTaskOpen(false);
  setEditingTask(null);
};
  console.log("Selected date:", selectedDate);
  console.log("Is valid date:", selectedDate instanceof Date && !isNaN(selectedDate.getTime()));
  const selectedDateString = format(selectedDate,"yyyy-MM-dd");
  const tasksForSelectedDate = tasks.filter(
    (task) => {
      const startDate= task.date;
      const endDate = task.deadlineDate || task.date;
      return (
        selectedDateString >= startDate && selectedDateString <= endDate
      );
  });
  const completedTasks = tasksForSelectedDate.filter(
    (task) =>task.status === "done"
  ).length;
  const totalTasks = tasksForSelectedDate.length;
  const progress = totalTasks === 0?0:Math.round((completedTasks / totalTasks)* 100);
  useEffect(() => {
    localStorage.setItem("dayflowTasks",JSON.stringify(tasks));
  }, [tasks] );
  return (
    
    <div className="app">
      <Navbar activePage={activePage} onNavigate={setActivePage} profile={profile} />
      
{activePage === "dashboard" ? (
  <div className="dashboard-layout">
    <Sidebar
      selectedDate={selectedDate}
      onDateSelect={setSelectedDate}
      activePage={activePage}
      onNavigate={setActivePage}
    />

    <main className="main-content">
      <div className="dashboard-top-row">
        <div className="dashboard-welcome">
          <p className="welcome-label">YOUR PERSONAL WORKSPACE</p>
          <h1>Good day! let's make it count.</h1>
          <p className="selected-date">
            {format(selectedDate, "EEEE,MMM do, yyyy")}
          </p>
        </div>
        <StickyNote />
      </div>

      <div className="progress-card">
        <div>
          <p>YOUR DAILY PROGRESS</p>
          <h2>{progress}% completed</h2>
          <span>{completedTasks} of {totalTasks} tasks completed</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="task-board">
        <TaskColumn
          title="To Do"
          color="#D6A35C"
          tasks={tasksForSelectedDate.filter((task) => task.status === "todo")}
          onToggleTask={handleToggleTask}
          onAddTask={() => {
            setEditingTask(null);
            setIsAddTaskOpen(true);
          }}
          onStatusChange={handleStatusChange}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />

        <TaskColumn
          title="In Progress"
          color="#7B9EAF"
          tasks={tasksForSelectedDate.filter((task) => task.status === "inprogress")}
          onToggleTask={handleToggleTask}
          onStatusChange={handleStatusChange}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />

        <TaskColumn
          title="Done"
          color="#83A47E"
          tasks={tasksForSelectedDate.filter((task) => task.status === "done")}
          onToggleTask={handleToggleTask}
          onStatusChange={handleStatusChange}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </main>
  </div>
  ) : activePage === "deadlines" ? (
  <UpcomingDeadlines tasks={tasks}
    onEditTask={handleEditTask}
    onDeleteTask={handleDeleteTask}/>
  ) : activePage === "planner" ? (
  <Planner tasks={tasks}
    selectedDate={selectedDate}
    onDateChange={setSelectedDate}
    onEditTask={handleEditTask}/>
) : activePage === "settings" ? (
  <div className="dashboard-layout">
    <Sidebar
      selectedDate={selectedDate}
      onDateSelect={setSelectedDate}
      activePage={activePage}
      onNavigate={setActivePage}/>
    <Settings
      profile={profile}
      onSaveProfile={handleSaveProfile}/>
  </div>
): activePage === "activities" ? (<Activities
    tasks={tasks}
    onEditTask={handleEditTask}
    onDeleteTask={handleDeleteTask}/>
) : activePage === "habits" ? (
  <div className="dashboard-layout">
    <Sidebar
      selectedDate={selectedDate}
      onDateSelect={setSelectedDate}
      activePage={activePage}
      onNavigate={setActivePage}/>
    <Habits />
  </div>
) : activePage === "projectGuide" ? (
  <ProjectGuide />
) : (
  <main className="main-content">
    <h2>Page is coming next!</h2>
  </main>
)
(
  <main className="main-content">
    <h2>Page is coming next!</h2>
  </main>
)} {isAddTaskOpen && (
      <AddTaskModal selectedDate={selectedDate}
        initialTask = {editingTask}
        onClose= {handleCloseModal }
        onAddTask={handleSaveTask}/>
      )}
    </div>
  );
}
export default App;