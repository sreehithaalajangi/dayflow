
import { useState } from "react";
import {format,addDays,subDays,addWeeks,subWeeks,startOfWeek,isSameDay,} from "date-fns";
import {ChevronLeft,ChevronRight,CalendarDays,} from "lucide-react";
function Planner({ tasks, selectedDate, onDateChange, onEditTask }) {
  const [view, setView] = useState("daily");
  const changeDate = (direction) => {
    if (view === "daily") {
      onDateChange(
        direction === "next"? addDays(selectedDate, 1): subDays(selectedDate, 1)
      );
    } else {
      onDateChange(
        direction === "next"? addWeeks(selectedDate, 1): subWeeks(selectedDate, 1)
      );
    }
  };
  const getTasksForDate = (date) => {
    const dateString = format(date, "yyyy-MM-dd");
    return tasks.filter((task) => {
      const startDate = task.date;
      const endDate = task.deadlineDate || task.date;
      return dateString >= startDate && dateString <= endDate;
    });
  };
  const weekStart = startOfWeek(selectedDate, {weekStartsOn: 1,
  });
  const weekDays = Array.from(
    { length: 7 },(_, index) => addDays(weekStart, index)
  );
  const renderTask = (task) => (
    <div
      className={`planner-task ${task.status}`}
      key={task.id}
      onClick={() => onEditTask(task)}>
      <strong>{task.title}</strong>
      <span>{task.category} · {task.priority}</span>
      <small>
        {task.status === "inprogress"? "In Progress": task.status === "done"? "Completed": "To Do"}
      </small>
    </div>
  );
  return (
    <main className="planner-page">
      <div className="planner-heading">
        <p>YOUR WORKSPACE</p>
        <h1>My Planner</h1>
        <span>Organise your days and plan your week.</span>
      </div>
      <div className="planner-toolbar">
        <div className="planner-view-buttons">
          <button
            className={view === "daily" ? "selected" : ""}
            onClick={() => setView("daily")}> Daily View
          </button>
          <button
            className={view === "weekly" ? "selected" : ""}
            onClick={() => setView("weekly")}>
            Weekly View
          </button>
        </div>
        <div className="planner-date-navigation">
          <button onClick={() => changeDate("previous")}>
            <ChevronLeft size={18} />
          </button>
          <strong>
            {view === "daily"
              ? format(selectedDate, "EEEE, dd MMM yyyy")
              : `${format(weekDays[0], "dd MMM")} - ${format(
                  weekDays[6],
                  "dd MMM yyyy"
                )}`}
          </strong>
          <button onClick={() => changeDate("next")}>
            <ChevronRight size={18} />
          </button>
          <button
            className="today-button"
            onClick={() => onDateChange(new Date())}>Today
          </button>
        </div>
      </div>
      {/* Daily View */}
      {view === "daily" ? (
        <section className="daily-planner">
          <h2>
            <CalendarDays size={19} />{format(selectedDate, "EEEE")}
          </h2>
          {getTasksForDate(selectedDate).length > 0 ? (
            getTasksForDate(selectedDate).map(renderTask)
          ) : (
            <p className="planner-empty">No tasks planned for this day.</p>
          )}
        </section>
      ) : (
        <section className="weekly-planner">
          {weekDays.map((day) => {
            const dayTasks = getTasksForDate(day);
            return (
              <div
                className={`week-day ${
                  isSameDay(day, selectedDate) ? "current-day" : ""
                }`}
                key={day.toISOString()}
                onClick={() => onDateChange(day)}>
                <div className="week-day-heading">
                  <span>{format(day, "EEE")}</span>
                  <strong>{format(day, "dd")}</strong>
                </div>
                {dayTasks.length > 0 ? (dayTasks.map(renderTask)
                ) : (<p className="week-empty">No tasks</p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
export default Planner;
