import { useState, useEffect } from "react";
import {UserRound,Save,Settings as SettingsIcon} from "lucide-react";
import "../styles/Settings.css";
function Settings({profile,onSaveProfile}){
    const [name,setName] = useState(profile.name);
    const [email,setEmail] = useState(profile.email);
    useEffect(() =>{
        setName(profile.name);
        setEmail(profile.email);
    },[profile]);
    const handleSave = (event) => {
        event.preventDefault();
        if(!name.trim() || !email.trim()){
            alert("Please enter your name and email.");
            return;
        }
        onSaveProfile({
            name:name.trim(),
            email:email.trim()
        });
        alert("Profile updated successfully");
    };
    return (
        <main className="settings-page">
            <div className="settings-heading">
                <p>PERSONALIZE YOUR WORKSPACE</p>
                <h1>Profile & Settings</h1>
                <span>Manage your personal information and preferences.</span>
            </div>
            <section className="settings-card">
                <div className="settings-card-heading">
                    <UserRound size={21}/>
                    <div>
                        <h2>Profile Information</h2>
                        <p>Update your personal details.</p>
                    </div>
                </div>
                <form onSubmit={handleSave}>
                    <label htmlFor="profile-name">Your Name</label>
                    <input id="profile-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"/>
                    <label htmlFor="profile-email">Email Address</label>
                    <input id="profile-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"/>  
                    <button type="submit" className="settings-save-button">
                        <Save size={17}/>Save Changes
                        </button>                  
                </form>
            </section>
            <section className="settings-card settings-about">
                <div className="settings-card-heading">
                    <SettingsIcon size={21} />
                    <div>
                        <h2>Workspace Settings</h2>
                        <p>Your Dayflow workspace is stored locally in this browser.</p>
                    </div>
                </div>
                <p className="settings-note">
                      Your tasks,habits,reminders and profile information are saved in this browser using LocalStorage.
                </p>
            </section>
        </main>
    );
}
export default Settings;