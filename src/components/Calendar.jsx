import React from "react";
import {addMonths,subMonths,format,startOfMonth,endOfMonth,startOfWeek,endOfWeek,eachDayOfInterval,isSameDay,isSameMonth,isToday}from "date-fns";
import {ChevronLeft,ChevronRight} from "lucide-react";
function Calendar({selectedDate,onDateSelect})
{
    const[currentMonth,setCurrentMonth] = React.useState(new Date());
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart,{weekStartsOn: 1});
    const calendarEnd = endOfWeek(monthEnd,{weekStartsOn:1});
    const calendarDays = eachDayOfInterval({
        start: calendarStart,
        end : calendarEnd
    });
    return (
        <div className="calendar">
            <div className="calendar-header">
                <h3>{format(currentMonth,"MMMM yyyy")}</h3>
                <div className="calendar-arrows">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth,1))}>
                        <ChevronLeft size={17}/>
                    </button>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth,1))}>
                        <ChevronRight size={17} />
                    </button>
                </div>
            </div>
            <div className="calendar-grid calendar-weekdays">
                {["MON","TUE","WED","THU","FRI","SAT","SUN"].map((day)=>(<span key={day}>{day}</span>))}
            </div>
            <div className="calendar-grid calendar-dates">
                {calendarDays.map((day) => (
                        <button key ={day.toISOString()}
                        className={`calendar-day
                            ${!isSameMonth(day,currentMonth)?"other-month" : ""}
                            ${isSameDay(day,selectedDate)? "selected-day" : ""}
                            ${isToday(day)?"today" : ""}
                        `}
                        onClick={() => onDateSelect(day)}>
                            {format(day,"d")}
                        </button>



                    ))
                }
            </div>
        </div>
    );
}
export default Calendar;