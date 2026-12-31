import {LayoutDashboard,ListChecks,CalendarClock,Repeat,Settings}from "lucide-react";
import Calendar from "./Calendar";
import "../styles/Sidebar.css";
function Sidebar({selectedDate,onDateSelect,activePage,onNavigate})
{
    return (
    <aside className="sidebar">
      <div className="sidebar-calendar-section">
        <h3 className="sidebar-heading">MY CALENDAR</h3>
        <Calendar selectedDate={selectedDate} onDateSelect={onDateSelect}/>
      </div>
      <div className="sidebar-menu">
        <h3 className="sidebar-heading">WORKSPACE</h3>
        <button
          className={`sidebar-menu-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </button>
        <button
          className={`sidebar-menu-item ${activePage === "activities" ? "active" : ""}`}
          onClick={() => onNavigate("activities")}>
          <ListChecks size={19} />
          <span>My Activities</span>
        </button>
        <button
          className={`sidebar-menu-item ${activePage === "deadlines" ? "active" : ""}`}
          onClick={() => onNavigate("deadlines")}>
          <CalendarClock size={19} />
          <span>Upcoming Deadlines</span>
        </button>
        <button
          className={`sidebar-menu-item ${activePage === "habits" ? "active" : ""}`}
          onClick={() => onNavigate("habits")}>
          <Repeat size={19} />
          <span>Daily Habits</span>
        </button>
      </div>
      <div
        className="sidebar-settings sidebar-menu-item"
        onClick={() => onNavigate("settings")}>
        <Settings size={19} />
        <span>Settings</span>
      </div>
    </aside>
  );
}

export default Sidebar;