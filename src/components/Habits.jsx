import { useState, useEffect } from "react";
import {format} from "date-fns";
import {Plus, Trash2,Repeat,CheckCircle2} from "lucide-react";
import "../styles/Habits.css";
function Habits(){
    const today = format(new Date(),"yyyy-MM-dd");
    const [habits,setHabits] = useState(() => {
        const savedHabits = localStorage.getItem("dayflowHabits");
        return savedHabits ? JSON.parse(savedHabits) : [];
    });
    const [habitName,setHabitName] = useState("");
    useEffect(() => {
        localStorage.setItem("dayflowHabits",JSON.stringify(habits));
    },[habits]);
    const handleAddHabit = (event) => {event?.preventDefault();
    const trimmedName = habitName.trim();
    if (!trimmedName) {
        alert("Please enter a habit name.");
        return;
    }
    const newHabit = {
        id: Date.now(),
        name: trimmedName,
        completedDates: []
    };
    setHabits((previousHabits) => [...previousHabits,
        newHabit
    ]);
    setHabitName("");
};
    const handleToggleHabit = (habitId) => {
        setHabits((previousHabits) => previousHabits.map((habit)=>{
            if(habit.id === habitId){
                const isCompleted = habit.completedDates.includes(today);
                return {
                    ...habit,completedDates:isCompleted?habit.completedDates.filter((date) => date !== today)
                    : [...habit.completedDates,today]
                };
            }
            return habit;
        }));
    };
    const handleDeleteHabit = (habitId) => {
    setHabits((previousHabits) =>
      previousHabits.filter((habit) => habit.id !== habitId)
    );
  };

  const completedCount = habits.filter((habit) =>
    habit.completedDates.includes(today)
  ).length;

  const totalHabits = habits.length;

  const progress = totalHabits === 0 ? 0: Math.round((completedCount / totalHabits) * 100);
  return (
    <main className="habits-page">
      <div className="habits-heading">
        <p className="habits-eyebrow">BUILD BETTER ROUTINES</p>
        <h1>Daily Habits</h1>
        <p>Small steps every day create meaningful progress.</p>
        <span>{format(new Date(), "EEEE, dd MMMM yyyy")}</span>
      </div>
      <section className="habits-progress-card">
        <div className="habits-progress-info">
          <div>
            <h2>Today's Progress</h2>
            <p>{completedCount} of {totalHabits} habits completed</p>
          </div>
          <strong>{progress}%</strong>
        </div>
        <div className="habits-progress-track">
          <div
            className="habits-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </section>
      <section className="habits-add-section">
        <h2>Create a habit</h2>
        <div className="habits-add-form">
          <input
            type="text"
            placeholder="Enter a habit, e.g. Read for 20 minutes"
            value={habitName}
            onChange={(event) => setHabitName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleAddHabit();}
            }}/>
          <button type="button" onClick={handleAddHabit}>
            <Plus size={18} />
            Add Habit
          </button>
        </div>
      </section>
      <section className="habits-list-section">
        <div className="habits-list-heading">
          <h2>My Habits</h2>
          <span>{totalHabits} habits</span>
        </div>
        {habits.length === 0 ? (
          <div className="habits-empty">
            <Repeat size={35} />
            <h3>No habits added yet</h3>
            <p>Add your first habit to start building your routine.</p>
          </div>
        ) : (
          habits.map((habit) => {
            const isCompleted = habit.completedDates.includes(today);
            return (
              <div className="habit-card" key={habit.id}>
                <label className="habit-checkbox-label">
                  <input
                    type="checkbox"
                    checked={isCompleted}
                    onChange={() => handleToggleHabit(habit.id)} />
                  <span className={isCompleted ? "habit-completed" : ""}>
                    {habit.name}
                  </span>
                </label>
                {isCompleted && (
                  <span className="habit-done-label">
                    <CheckCircle2 size={15} />
                    Completed
                  </span>
                )}
                <button
                  type="button"
                  className="habit-delete-button"
                  onClick={() => handleDeleteHabit(habit.id)}
                  aria-label={`Delete ${habit.name}`}>
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })
        )}
      </section>
    </main>
  );
}
export default Habits;
