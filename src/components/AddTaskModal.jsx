import {useState , useEffect} from "react";
import {format} from "date-fns";
import {X} from "lucide-react";
import "../styles/AddTaskModal.css";
function AddTaskModal({selectedDate, onClose,onAddTask , initialTask}){
    const getInitialFormData = () => ({
        title: initialTask?.title || "",
        description: initialTask?.description || "",
        category: initialTask?.category || "Personal",
        priority: initialTask?.priority || "Medium" ,
        date: initialTask?.date || format(selectedDate,"yyyy-MM-dd"),
        deadlineDate: initialTask?.deadlineDate || initialTask?.date || format(selectedDate,"yyyy-MM-dd"),
    });
    const [formData,setFormData] = useState(getInitialFormData);
    useEffect(() => {
        setFormData(getInitialFormData());   } ,
    [initialTask, selectedDate]);
    const handleChange = (event) => {
        const {name,value} = event.target;
        setFormData((previousData)=>({
            ...previousData,[name]: value,
        }));
    };
    const handleSubmit = (event) => {
        event.preventDefault();
            if(!formData.title.trim()){
            alert("Please enter a task title.");
            return;
        }
        if (formData.deadlineDate < formData.date){
            alert("Deadline cannot be before the task date.");
            return;
        }
        onAddTask(formData);
    };
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="task-modal" onClick={(event)=> event.stopPropagation()}>
                <div className="modal-header">
                    <div>
                        <p className="modal-label">Your Workspace</p>
                        <h2>{initialTask? "Edit Task " : "Add a new Task" }</h2>
                        <p className="modal-subtitle">{initialTask ? "Update your task details." : "Plan your day, one task at a time."}</p>
                    </div>
                    <button type="button" className="modal-close" onClick={onClose}>
                        <X size={20}/>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Task Title * </label>
                        <input type="text"
                         name="title" 
                         placeholder="What do you need to do?" 
                         value={formData.title} 
                         onChange={handleChange}
                         required /> 
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" 
                        placeholder="Add some details about your task..."
                        value={formData.description} 
                        onChange={handleChange} 
                        rows="3" />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select name="category"
                            value={formData.category}
                            onChange={handleChange}>
                                <option value="Personal">Personal</option>
                                <option value="Learning">Learning</option>
                                <option value="Development">Development</option>
                                <option value="Project">Project</option>
                                <option value="Work">Work</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Priority</label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>

                            </select>
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label> Task Date</label>
                            <input type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required />
                        </div>
                        <div className="form-group">
                            <label> Deadline Date </label>
                            <input 
                            type="date"
                            name="deadlineDate"
                            value={formData.deadlineDate}
                            min={formData.date}
                            onChange={handleChange}
                            required />
                        </div>
                    </div>
                    <div className="modal-actions">
                        <button
                        type="button"
                        className="cancel-button"
                        onClick={onClose}
                        >Cancel</button>
                        <button type="submit" className="submit-task-button">
                           {initialTask ? "Update Task" : "Add Task"}
                        </button>
                    </div>
                    

                </form>
            </div>
             
        </div>
    );
}
export default AddTaskModal;