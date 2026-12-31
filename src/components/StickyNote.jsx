import { useState,useEffect } from "react";
import {Pin,Trash2} from "lucide-react";
import "../styles/StickyNote.css";
function StickyNote(){
    const [note,setNote] = useState(()=>{
        return localStorage.getItem("dayflowStickyNote") || "";
    });
    useEffect(() => {
        localStorage.setItem("dayflowStickyNote",note);
    },[note]);
    const handleClearNote =() => {
        setNote("");
    };
    return (
        <div className="sticky-note">
            <div className="sticky-note-header">
                <div className="sticky-note-title">
                    <Pin size={16} />
                    <h3>Quick Notes</h3>
                </div>
                <button 
                    className="clear-note-button"
                    onClick={handleClearNote}
                    title="Clear note"
                    aria-label="Clear note"
                    type="button">
                        <Trash2 size={15} />
                </button>
            </div>
            <p className="sticky-note-subtitle">
                Things to remember....
            </p>
            <textarea 
                className="sticky-note-input"
                placeholder="Write your important reminders here..."
                value={note}
                onChange={(event) => setNote(event.target.value)}/>
            <p className="sticky-note-footer">
                Saved automatically
            </p>

        </div>
    );
}
export default StickyNote;