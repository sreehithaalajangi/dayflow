import {BookOpen,Code2,Layers,Database,Lightbulb,Bug,Sparkles,GraduationCap,Monitor,ListChecks,
  CalendarDays,User,Clock,Search,CheckCircle2,HardDrive,Smartphone,} from "lucide-react";
import "../styles/ProjectGuide.css";
function ProjectGuide() {
  return (
    <main className="project-guide">
      <header className="guide-hero">
        <p className="guide-eyebrow">BEHIND THE PROJECT</p>
        <h1>Understanding Dayflow</h1>
        <p>
          The idea, technologies, implementation, challenges and
          learnings behind my personal task management application.
        </p>
        <div className="guide-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>Vite</span>
          <span>CSS</span>
          <span>LocalStorage</span>
        </div>
      </header>
      <nav className="guide-toc">
        <h2><BookOpen size={19} /> Contents</h2>
        <div>
          <a href="#overview">01. Project Overview</a>
          <a href="#environment">02. Development Environment</a>
          <a href="#technology">03. Technology Stack</a>
          <a href="#architecture">04. Project Architecture</a>
          <a href="#react-concepts">05. React Concepts</a>
          <a href="#components">06. Components and Actual Props</a>
          <a href="#hooks">07. Hooks Used in Dayflow</a>
          <a href="#features">08. Feature Implementation</a>
          <a href="#storage">09. LocalStorage and Data Flow</a>
          <a href="#axios">10. Axios and API Integration</a>
          <a href="#ai-tools">11. AI Tools and Assistance</a>
          <a href="#learnings">12. My Learnings</a>
          <a href="#mistakes">13. Common Mistakes and Solutions</a>
          <a href="#limitations">14. Limitations and Future Scope</a>
          <a href="#glossary">15. Technical Glossary</a>
        </div>
      </nav>
      <section className="guide-section" id="overview">
        <div className="guide-section-title">
          <Lightbulb size={22} />
          <div>
            <p>01 / THE IDEA</p>
            <h2>Project Overview</h2>
          </div>
        </div>
        <h3>What is Dayflow?</h3>
        <p>
          Dayflow is a responsive personal task management and daily
          productivity website developed to help users organise their
          activities, manage deadlines, plan schedules and build
          consistent daily habits.
        </p>
        <h3>Why did I create it?</h3>
        <p>
          Managing tasks across different notes, calendars and reminders
          can become confusing. I wanted to bring these everyday
          productivity activities into one organised workspace.
        </p>
        <h3>What problem does it solve?</h3>
        <ul>
          <li>Organises tasks into To Do, In Progress and Done.</li>
          <li>Provides a calendar to select dates and view scheduled tasks.</li>
          <li>Tracks upcoming and overdue deadlines.</li>
          <li>Provides daily and weekly planning views.</li>
          <li>Tracks daily habits and completion history.</li>
          <li>Provides a sticky note for quick reminders.</li>
          <li>Allows users to update their profile information.</li>
          <li>Saves information in the browser after refreshing the page.</li>
        </ul>
        <h3>Main objective</h3>
        <p>
          To build a clean, responsive and easy-to-use productivity
          application while applying React concepts such as components,
          props, state, Hooks, event handling and reusable UI.
        </p>
      </section>
      <section className="guide-section" id="environment">
        <div className="guide-section-title">
          <Monitor size={22} />
          <div>
            <p>02 / WHERE IT WAS CREATED</p>
            <h2>Development Environment</h2>
          </div>
        </div>
        <div className="guide-info-grid">
          <article>
            <strong>Code editor</strong>
            <p>Visual Studio Code (VS Code)</p>
          </article>
          <article>
            <strong>Operating environment</strong>
            <p>Windows</p>
          </article>
          <article>
            <strong>Project folder</strong>
            <p>React-Projects/dayflow</p>
          </article>
          <article>
            <strong>Development server</strong>
            <p>Vite</p>
          </article>
        </div>
        <h3>Creating the React project</h3>
        <p>
          I created Dayflow using Vite with its React template.
          Vite provides the development server and build process.
        </p>
        <pre><code>{`npm.cmd create vite@latest dayflow -- --template react`}</code></pre>
        <h3>Installing dependencies</h3>
        <pre><code>{`npm.cmd install`}</code></pre>
        <h3>Starting the development server</h3>
        <pre><code>{`npm.cmd run dev`}</code></pre>
        <h3>Testing on a mobile phone</h3>
        <p>
          To access the development website from a phone connected
          to the same Wi-Fi network, I used:
        </p>
        <pre><code>{`npm.cmd run dev -- --host 0.0.0.0`}</code></pre>
        <p>
          After starting the server, I used my computer's local
          IPv4 address with port 5173 in the phone browser.
        </p>
      </section>
      <section className="guide-section" id="technology">
        <div className="guide-section-title">
          <Code2 size={22} />
          <div>
            <p>03 / TECHNOLOGIES USED</p>
            <h2>Technology Stack</h2>
          </div>
        </div>
        <div className="guide-tech-card">
          <h3>HTML and JSX</h3>
          <p>
            HTML provides the basic structure of a web page.
            In React, JSX is used to describe the user interface
            inside JavaScript components. JSX looks similar to HTML
            but also supports JavaScript expressions.
          </p>
        </div>
        <div className="guide-tech-card">
          <h3>CSS</h3>
          <p>
            CSS controls the visual appearance of Dayflow, including
            colours, spacing, layouts, typography, cards, buttons
            and responsive behaviour through media queries.
          </p>
        </div>
        <div className="guide-tech-card">
          <h3>JavaScript</h3>
          <p>
            JavaScript handles application logic, events, task
            operations, filtering, date comparisons, calculations
            and LocalStorage interactions.
          </p>
        </div>
        <div className="guide-tech-card">
          <h3>React.js</h3>
          <p>
            React is the JavaScript library used to build the user
            interface. Dayflow is divided into reusable components.
            React state manages changing information and updates
            the interface when state changes.
          </p>
        </div>
        <div className="guide-tech-card">
          <h3>Vite</h3>
          <p>
            Vite is the development and build tool used to create,
            run and prepare the React application for deployment.
          </p>
        </div>

        <div className="guide-tech-card">
          <h3>date-fns</h3>
          <p>
            A JavaScript date utility library used for formatting
            dates, finding the beginning of months and weeks,
            comparing dates and generating calendar days.
          </p>
        </div>

        <div className="guide-tech-card">
          <h3>Lucide React</h3>
          <p>
            An icon library used for interface icons such as
            CalendarDays, Search, Pencil, Trash2, Bell,
            CheckCircle2 and other visual indicators.
          </p>
        </div>

        <div className="guide-tech-card">
          <h3>Browser LocalStorage</h3>
          <p>
            A browser storage feature used to save tasks, habits,
            profile information and sticky notes on the current
            browser and device.
          </p>
        </div>
      </section>
      <section className="guide-section" id="architecture">
        <div className="guide-section-title">
          <Layers size={22} />
          <div>
            <p>04 / HOW THE CODE IS ORGANised</p>
            <h2>Project Architecture</h2>
          </div>
        </div>

        <p>
          Dayflow follows a component-based React structure.
          Instead of writing the entire application in one file,
          each major feature is separated into its own component.
        </p>

        <pre><code>{`src/
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── Calendar.jsx
│   ├── TaskCard.jsx
│   ├── TaskColumn.jsx
│   ├── AddTaskModal.jsx
│   ├── StickyNote.jsx
│   ├── UpcomingDeadlines.jsx
│   ├── Planner.jsx
│   ├── Activities.jsx
│   ├── Habits.jsx
│   ├── Settings.jsx
│   └── ProjectGuide.jsx
│
├── styles/
│   ├── global.css
│   ├── Navbar.css
│   ├── Sidebar.css
│   ├── Dashboard.css
│   ├── AddTaskModal.css
│   ├── StickyNote.css
│   ├── UpcomingDeadlines.css
│   ├── Planner.css
│   ├── Activities.css
│   ├── Habits.css
│   ├── Settings.css
│   └── ProjectGuide.css
│
├── App.jsx
└── main.jsx`}</code></pre>

        <h3>What does each folder do?</h3>
        <p>
          <strong>components/</strong> contains reusable React
          components and individual page features.
        </p>
        <p>
          <strong>styles/</strong> contains CSS files that control
          the appearance of components and pages.
        </p>
        <p>
          <strong>App.jsx</strong> is the main application component.
          It manages shared application state, page navigation,
          task operations and data passed to child components.
        </p>
        <p>
          <strong>main.jsx</strong> is the entry point. It renders
          the App component into the HTML root element.
        </p>
        <h3>How do components communicate?</h3>
        <p>
          The App component owns shared information such as tasks,
          profile details and the selected date. It passes the
          required information and functions to child components
          through props.
        </p>
        <p>
          A child component can call a function received through
          props to request an update. The parent updates its state,
          and React renders the updated information.
        </p>
      </section>
      <section className="guide-section" id="react-concepts">
        <div className="guide-section-title">
          <Code2 size={22} />
          <div>
            <p>05 / REACT FUNDAMENTALS</p>
            <h2>React Concepts Used</h2>
          </div>
        </div>
        <h3>1. Components</h3>

        <p>
          A component is a reusable piece of the user interface.
          In Dayflow, Navbar, Calendar, TaskCard, Planner and
          Habits are examples of components.
        </p>

        <pre><code>{`function TaskCard() {
  return (
    <div className="task-card">
      My Task
    </div>
  );
}

export default TaskCard;`}</code></pre>

        <h3>2. JSX</h3>

        <p>
          JSX allows us to write UI markup inside JavaScript.
          JavaScript expressions are placed inside curly braces.
        </p>

        <pre><code>{`const taskTitle = "Practice React";

return <h2>{taskTitle}</h2>;`}</code></pre>

        <h3>3. Props</h3>

        <p>
          Props are the data and functions that a parent component
          passes to a child component. In Dayflow, props allow
          components to share task information, selected dates
          and event-handler functions.
        </p>

        <pre><code>{`function TaskCard({ task, onToggleTask }) {
  return (
    <div>
      <h3>{task.title}</h3>

      <input
        type="checkbox"
        checked={task.status === "Done"}
        onChange={() => onToggleTask(task.id)}
      />
    </div>
  );
}`}</code></pre>

        <p>
          Here, <strong>task</strong> contains the task information
          and <strong>onToggleTask</strong> is a function received
          from the parent. Props are read-only inside the child.
        </p>
        <h3>4. State and useState</h3>
        <p>
          State stores information that can change while the
          application is running. Dayflow uses useState to manage
          tasks, selected dates, profile details, form values,
          search filters and other interactive information.
        </p>
        <pre><code>{`const [search, setSearch] = useState("");
setSearch("React");`}</code></pre>
        <p>
          <strong>search</strong> is the current value.
          <strong> setSearch</strong> updates that value.
          When state changes, React renders the updated UI.
        </p>
        <h3>5. useEffect</h3>
        <p>
          useEffect is used for side effects after rendering.
          In Dayflow, it is used to save information to LocalStorage
          and synchronise form values when profile information changes.
        </p>
        <pre><code>{`useEffect(() => {
  localStorage.setItem(
    "dayflowTasks",
    JSON.stringify(tasks)
  );
}, [tasks]);`}</code></pre>
        <p>
          The dependency array contains <strong>tasks</strong>.
          The effect runs after renders when the tasks value changes.
        </p>
        <h3>6. Event handling</h3>
        <p>
          Events allow users to interact with the website.
          Dayflow uses onClick, onChange, onSubmit and onKeyDown
          to respond to user actions.
        </p>

        <pre><code>{`<button onClick={handleAddTask}>
  Add Task
</button>
<input
  value={search}
  onChange={(event) => setSearch(event.target.value)}
/>`}</code></pre>
        <h3>7. Conditional rendering</h3>
        <p>
          Conditional rendering displays different UI depending
          on a condition. Dayflow uses it to display different
          pages, empty states and completed-task information.
        </p>
        <pre><code>{`{tasks.length > 0 ? (
  <TaskList tasks={tasks} />
) : (
  <p>No tasks available.</p>
)}`}</code></pre>
        <h3>8. Rendering lists with map()</h3>
        <p>
          The map method creates UI elements from an array.
          A unique key helps React identify each item when
          the list changes.
        </p>
        <pre><code>{`tasks.map((task) => (
  <TaskCard
    key={task.id}
    task={task}
  />
))`}</code></pre>
        <h3>9. Updating arrays and objects</h3>
        <p>
          Dayflow uses methods such as map(), filter() and the
          spread operator to create updated arrays and objects
          instead of directly changing existing state.
        </p>

        <pre><code>{`setTasks((previousTasks) =>
  previousTasks.filter(
    (task) => task.id !== taskId
  )
);`}</code></pre>

        <h3>10. Controlled components</h3>

        <p>
          A controlled input gets its displayed value from React
          state through value and onChange. Dayflow uses this
          approach in forms such as task creation, profile settings
          and Activities search.
        </p>

        <h3>11. Lifting state up</h3>

        <p>
          When multiple components need the same information,
          the shared state can be stored in their common parent.
          In Dayflow, App manages shared task and profile information
          and passes the required data to child components.
        </p>
      </section>

      <section className="guide-section" id="components">
        <div className="guide-section-title">
          <ListChecks size={22} />
          <div>
            <p>06 / COMPONENT REFERENCE</p>
            <h2>Components and Actual Props</h2>
          </div>
        </div>

        <p>
          This section explains how the components are used in
          Dayflow and what information is passed between them.
          The props listed below follow the implementation discussed
          during development.
        </p>

        <div className="guide-component">
          <h3>1. App.jsx</h3>

          <p><strong>Role:</strong> Main application component and shared state owner.</p>
          <p>
            <strong>State used:</strong> tasks, selectedDate, activePage,
            profile, isAddTaskOpen and editingTask.
          </p>
          <p>
            <strong>Important functions:</strong>
            handleAddTask, handleToggleTask, handleStatusChange,
            handleEditTask, handleDeleteTask, handleSaveTask,
            handleCloseModal and handleSaveProfile.
          </p>
          <p>
            <strong>Responsibility:</strong> Maintains shared data,
            handles task operations, controls page navigation and
            passes information to child components.
          </p>
        </div>
        <div className="guide-component">
          <h3>2. Navbar.jsx</h3>
          <p><strong>Role:</strong> Top navigation, logo and profile information.</p>
          <p><strong>Props used:</strong></p>
          <ul>
            <li>
              <strong>activePage</strong> – identifies the currently
              selected page so the correct navigation item is highlighted.
            </li>
            <li>
              <strong>onNavigate</strong> – function used to change
              the active page when a navigation item is clicked.
            </li>
            <li>
              <strong>profile</strong> – provides the user's name
              and email for the profile section.
            </li>
          </ul>
          <p>
            <strong>State/effects:</strong> No local state or effect
            is required in the discussed implementation.
          </p>
        </div>

        <div className="guide-component">
          <h3>3. Sidebar.jsx</h3>
          <p><strong>Role:</strong> Calendar and workspace navigation.</p>
          <p><strong>Props used:</strong></p>
          <ul>
            <li><strong>selectedDate</strong> – current selected calendar date.</li>
            <li><strong>onDateSelect</strong> – updates the selected date in App.</li>
            <li><strong>activePage</strong> – identifies the active page.</li>
            <li><strong>onNavigate</strong> – changes the active page.</li>
          </ul>
          <p>
            <strong>State/effects:</strong> The sidebar receives
            shared date and navigation information through props.
          </p>
        </div>
        <div className="guide-component">
          <h3>4. Calendar.jsx</h3>
          <p><strong>Role:</strong> Displays a monthly calendar with date selection and month navigation.</p>
          <p><strong>Props used:</strong></p>
          <ul>
            <li><strong>selectedDate</strong> – identifies the selected date.</li>
            <li><strong>onDateSelect</strong> – sends the newly selected date to the parent.</li>
          </ul>
          <p>
            <strong>State:</strong> currentMonth, used to navigate
            between months.
          </p>
          <p>
            <strong>Library:</strong> date-fns for date calculations
            and comparisons.
          </p>
        </div>
        <div className="guide-component">
          <h3>5. TaskCard.jsx</h3>

          <p><strong>Role:</strong> Displays an individual task and its actions.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>task</strong> – contains the task's title, description, category, priority, dates and status.</li>
            <li><strong>onToggleTask</strong> – handles checkbox changes and task completion.</li>
            <li><strong>onStatusChange</strong> – updates the task's status.</li>
          </ul>

          <p>
            <strong>Responsibility:</strong> Displays task details
            and allows the user to interact with the task.
          </p>
        </div>

        <div className="guide-component">
          <h3>6. TaskColumn.jsx</h3>

          <p><strong>Role:</strong> Displays tasks grouped under a status column.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>title</strong> – column heading such as To Do, In Progress or Done.</li>
            <li><strong>tasks</strong> – tasks displayed inside the column.</li>
            <li><strong>color</strong> – visual colour for the column.</li>
            <li><strong>onToggleTask</strong> – handles task completion.</li>
            <li><strong>onAddTask</strong> – opens the task creation form.</li>
            <li><strong>onStatusChange</strong> – changes a task's status.</li>
            <li><strong>onEditTask</strong> – opens a task for editing.</li>
            <li><strong>onDeleteTask</strong> – deletes a task.</li>
          </ul>
        </div>

        <div className="guide-component">
          <h3>7. AddTaskModal.jsx</h3>

          <p><strong>Role:</strong> Form for creating and editing tasks.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>selectedDate</strong> – provides the selected date for a new task.</li>
            <li><strong>onClose</strong> – closes the modal.</li>
            <li><strong>onAddTask</strong> – submits the task information to the parent.</li>
            <li><strong>initialTask</strong> – provides existing task details when editing.</li>
          </ul>

          <p>
            <strong>State:</strong> formData, which stores the
            values entered into the task form.
          </p>

          <p>
            <strong>Effect:</strong> Updates or resets formData
            when initialTask or selectedDate changes.
          </p>
        </div>

        <div className="guide-component">
          <h3>8. Activities.jsx</h3>

          <p><strong>Role:</strong> Displays tasks and provides search and filtering.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>tasks</strong> – provides the task list.</li>
            <li><strong>onEditTask</strong> – opens the selected task for editing.</li>
            <li><strong>onDeleteTask</strong> – deletes the selected task.</li>
          </ul>

          <p>
            <strong>State:</strong> search, statusFilter,
            categoryFilter and priorityFilter.
          </p>

          <p>
            <strong>Responsibility:</strong> Filters tasks based
            on the user's search text and selected filter values.
          </p>
        </div>

        <div className="guide-component">
          <h3>9. Planner.jsx</h3>

          <p><strong>Role:</strong> Provides daily and weekly task planning.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>tasks</strong> – provides tasks to display in the planner.</li>
            <li><strong>selectedDate</strong> – identifies the selected date.</li>
            <li><strong>onDateChange</strong> – updates the selected date when a planner date is selected.</li>
            <li><strong>onEditTask</strong> – opens a task for editing.</li>
          </ul>

          <p>
            <strong>State:</strong> view, which stores whether
            the user is viewing the daily or weekly planner.
          </p>

          <p>
            <strong>Library:</strong> date-fns for date navigation,
            week calculations and date comparisons.
          </p>
        </div>

        <div className="guide-component">
          <h3>10. UpcomingDeadlines.jsx</h3>

          <p><strong>Role:</strong> Displays overdue, due today and upcoming tasks.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>tasks</strong> – provides all tasks for deadline checking.</li>
            <li><strong>onEditTask</strong> – opens a task for editing.</li>
            <li><strong>onDeleteTask</strong> – deletes a task.</li>
          </ul>

          <p>
            <strong>Responsibility:</strong> Excludes completed tasks,
            compares pending task deadlines and displays them in
            the appropriate section.
          </p>
        </div>

        <div className="guide-component">
          <h3>11. Habits.jsx</h3>

          <p><strong>Role:</strong> Creates, completes and deletes daily habits.</p>

          <p><strong>Props:</strong> No props in the discussed implementation.</p>

          <p><strong>State used:</strong></p>

          <ul>
            <li><strong>habits</strong> – stores the list of habits and completion history.</li>
            <li><strong>habitName</strong> – stores the habit name entered by the user.</li>
          </ul>

          <p>
            <strong>Effect:</strong> Saves habit information to
            LocalStorage whenever habits change.
          </p>
        </div>

        <div className="guide-component">
          <h3>12. StickyNote.jsx</h3>

          <p><strong>Role:</strong> Provides a persistent quick-notes area.</p>

          <p><strong>Props:</strong> No props in the discussed implementation.</p>

          <p><strong>State:</strong> note, which stores the sticky-note text.</p>

          <p>
            <strong>Effect:</strong> Saves the note to LocalStorage
            whenever its value changes.
          </p>
        </div>

        <div className="guide-component">
          <h3>13. Settings.jsx</h3>

          <p><strong>Role:</strong> Allows users to update their name and email.</p>

          <p><strong>Props used:</strong></p>

          <ul>
            <li><strong>profile</strong> – provides the current profile information.</li>
            <li><strong>onSaveProfile</strong> – sends the updated profile to App.</li>
          </ul>

          <p><strong>State used:</strong></p>

          <ul>
            <li><strong>name</strong> – stores the editable name.</li>
            <li><strong>email</strong> – stores the editable email address.</li>
          </ul>

          <p>
            <strong>Effect:</strong> Synchronises the form values
            when the profile prop changes.
          </p>
        </div>

        <div className="guide-component">
          <h3>14. ProjectGuide.jsx</h3>

          <p><strong>Role:</strong> Documents the project, technologies, features and learning experience.</p>

          <p>
            <strong>Props/state/effects:</strong> No props, state
            or effects are required for this static documentation page.
          </p>
        </div>
      </section>

      {/* 07 HOOKS */}
      <section className="guide-section" id="hooks">
        <div className="guide-section-title">
          <Code2 size={22} />
          <div>
            <p>07 / REACT HOOKS IN PRACTICE</p>
            <h2>Hooks Used in Dayflow</h2>
          </div>
        </div>

        <p>
          Rather than using Hooks only for practice examples,
          I implemented them in different components to manage
          real application behaviour.
        </p>

        <h3>useState in App.jsx</h3>

        <p>
          App uses state to manage the shared information required
          throughout the application.
        </p>

        <ul>
          <li><strong>tasks</strong> – stores all task objects.</li>
          <li><strong>selectedDate</strong> – stores the date selected in the calendar.</li>
          <li><strong>activePage</strong> – stores the currently displayed page.</li>
          <li><strong>profile</strong> – stores the user's name and email.</li>
          <li><strong>isAddTaskOpen</strong> – controls whether the task modal is visible.</li>
          <li><strong>editingTask</strong> – stores the task currently being edited.</li>
        </ul>

        <h3>useEffect in App.jsx</h3>

        <p>
          App uses useEffect to save tasks and profile information
          to LocalStorage when their state changes.
        </p>

        <h3>useState in Activities.jsx</h3>

        <ul>
          <li><strong>search</strong> – stores the text entered in the search field.</li>
          <li><strong>statusFilter</strong> – stores the selected task status.</li>
          <li><strong>categoryFilter</strong> – stores the selected category.</li>
          <li><strong>priorityFilter</strong> – stores the selected priority.</li>
        </ul>

        <p>
          These state values control which tasks are displayed
          in the Activities page.
        </p>

        <h3>useState and useEffect in Habits.jsx</h3>

        <ul>
          <li><strong>habits</strong> – stores habit information.</li>
          <li><strong>habitName</strong> – stores the new habit entered by the user.</li>
        </ul>

        <p>
          useEffect saves the habits array to LocalStorage when
          the habit information changes.
        </p>

        <h3>useState and useEffect in Settings.jsx</h3>

        <ul>
          <li><strong>name</strong> – stores the editable profile name.</li>
          <li><strong>email</strong> – stores the editable profile email.</li>
        </ul>

        <p>
          useEffect updates the form values when the profile
          received from App changes.
        </p>

        <h3>useState in Planner.jsx</h3>

        <p>
          The planner uses state to switch between Daily View
          and Weekly View.
        </p>

        <h3>useState and useEffect in StickyNote.jsx</h3>

        <p>
          The note state stores the current note text. An effect
          saves changes to LocalStorage so the note remains
          available after a refresh.
        </p>

        <h3>Why are these Hooks useful?</h3>

        <p>
          useState makes interactive features possible by storing
          changing values. useEffect allows the application to
          synchronise those values with browser storage and other
          external behaviour.
        </p>
      </section>

      {/* 08 FEATURES */}
      <section className="guide-section" id="features">
        <div className="guide-section-title">
          <ListChecks size={22} />
          <div>
            <p>08 / HOW THE FEATURES WORK</p>
            <h2>Feature Implementation</h2>
          </div>
        </div>

        <h3>1. Task management</h3>

        <p>
          Tasks are stored as objects inside the tasks array.
          Each task contains information such as:
        </p>

        <ul>
          <li>id – unique task identifier.</li>
          <li>title – task name.</li>
          <li>description – additional task details.</li>
          <li>category – task category.</li>
          <li>priority – task priority.</li>
          <li>date – task start date.</li>
          <li>deadlineDate – task deadline.</li>
          <li>status – To Do, In Progress or Done.</li>
        </ul>

        <p>
          Adding a task creates a new object. Editing updates
          the matching task. Deleting removes the selected task
          from the array. Status changes update the task's status.
        </p>

        <h3>2. Task completion</h3>

        <p>
          Each task has a checkbox. When the user checks it,
          the task status changes to Done. Unchecking a completed
          task moves it back to To Do, according to the current
          task-toggle logic.
        </p>

        <h3>3. Calendar and date-based tasks</h3>

        <p>
          The Calendar component displays a monthly calendar.
          Selecting a date updates selectedDate in App.
        </p>

        <p>
          The dashboard uses the selected date and each task's
          start date and deadline to determine which tasks should
          appear on that date.
        </p>

        <h3>4. Daily progress</h3>

        <p>
          The application counts completed tasks for the selected
          date and calculates the completion percentage.
        </p>

        <pre><code>{`progress =
  totalTasks === 0
    ? 0
    : Math.round(
        (completedTasks / totalTasks) * 100
      );`}</code></pre>

        <h3>5. Planner</h3>

        <p>
          The Planner provides two views. Daily View displays
          tasks for the selected date. Weekly View displays
          a seven-day schedule and the tasks associated with
          each day.
        </p>

        <h3>6. Upcoming deadlines</h3>

        <p>
          Completed tasks are excluded from the pending deadline
          list. The remaining tasks are grouped into overdue,
          due today and upcoming sections based on their deadlines.
        </p>

        <h3>7. Activities search and filters</h3>

        <p>
          The Activities page filters the task array using
          search text, status, category and priority.
          Tasks are displayed when they satisfy the selected
          filter conditions.
        </p>

        <h3>8. Daily habits</h3>

        <p>
          Each habit has a completedDates array. When a user
          checks a habit, the current date is added to that array.
          Unchecking it removes the current date without deleting
          previous completion history.
        </p>

        <h3>9. Sticky notes</h3>

        <p>
          The note text is stored in component state and saved
          automatically to LocalStorage. Clearing the note
          changes its value to an empty string.
        </p>

        <h3>10. Profile and settings</h3>

        <p>
          The Settings form maintains editable name and email
          values. When the user saves the form, the updated
          profile is sent to App through onSaveProfile.
          App updates the profile state and saves it to LocalStorage.
        </p>

        <h3>11. Responsive design</h3>

        <p>
          CSS media queries adjust layouts for smaller screens.
          Navigation, dashboard sections, forms and planner
          layouts are adapted to fit different screen sizes.
        </p>
      </section>

      {/* 09 LOCAL STORAGE */}
      <section className="guide-section" id="storage">
        <div className="guide-section-title">
          <Database size={22} />
          <div>
            <p>09 / SAVING APPLICATION DATA</p>
            <h2>LocalStorage and Data Flow</h2>
          </div>
        </div>

        <h3>What is LocalStorage?</h3>

        <p>
          LocalStorage is a browser feature that stores data as
          key-value pairs. The stored information remains available
          after refreshing the page and reopening the browser,
          subject to browser storage rules.
        </p>

        <h3>Storage keys used in Dayflow</h3>

        <div className="guide-storage-list">
          <p><code>dayflowTasks</code> – stores the task array.</p>
          <p><code>dayflowProfile</code> – stores the profile object.</p>
          <p><code>dayflowHabits</code> – stores the habits array.</p>
          <p><code>dayflowStickyNote</code> – stores the sticky-note text.</p>
        </div>

        <h3>Why JSON.stringify and JSON.parse?</h3>

        <p>
          LocalStorage stores strings. JSON.stringify converts
          JavaScript objects or arrays into strings before saving.
          JSON.parse converts the stored string back into a
          JavaScript value when loading it.
        </p>

        <pre><code>{`// Saving data
localStorage.setItem(
  "dayflowTasks",
  JSON.stringify(tasks)
);

// Reading data
const savedTasks = JSON.parse(
  localStorage.getItem("dayflowTasks")
);`}</code></pre>

        <h3>How data flows in Dayflow</h3>

        <ol>
          <li>The user performs an action, such as adding a task.</li>
          <li>The child component calls a function received through props.</li>
          <li>App updates the tasks state.</li>
          <li>React renders the updated information.</li>
          <li>useEffect saves the updated tasks to LocalStorage.</li>
          <li>When the page is refreshed, saved data is loaded again.</li>
        </ol>

        <h3>Important limitation</h3>

        <p>
          LocalStorage belongs to a particular browser and device.
          It does not synchronise information between a phone and
          laptop. It also does not provide user authentication,
          centralised storage or cloud backups.
        </p>
      </section>

      {/* 10 AXIOS */}
      <section className="guide-section" id="axios">
        <div className="guide-section-title">
          <HardDrive size={22} />
          <div>
            <p>10 / HTTP REQUESTS AND API CONCEPTS</p>
            <h2>Axios and API Integration</h2>
          </div>
        </div>

        <h3>What is Axios?</h3>

        <p>
          Axios is a JavaScript HTTP client library. It is used
          to send HTTP requests from a frontend application to
          a backend server or an external API.
        </p>

        <p>
          For example, a frontend application can use Axios to
          request task information from a server, create a new
          task or update existing information.
        </p>

        <h3>Was Axios used in Dayflow?</h3>

        <p>
          Axios was installed as a project dependency, but it
          has not been used in the current Dayflow implementation.
          There are no Axios API requests in the features currently
          implemented.
        </p>

        <p>
          The current application uses React state and browser
          LocalStorage to manage and save its information.
        </p>

        <h3>Example of how Axios can be used</h3>

        <pre><code>{`import axios from "axios";

// Example GET request
const response = await axios.get(
  "https://api.example.com/tasks"
);

console.log(response.data);`}</code></pre>

        <p>
          This is only an example of a possible API request.
          It is not currently part of the Dayflow application.
        </p>

        <h3>Axios versus LocalStorage</h3>

        <div className="guide-info-grid">
          <article>
            <strong>Axios</strong>
            <p>
              Sends HTTP requests to servers and APIs to exchange data.
            </p>
          </article>

          <article>
            <strong>LocalStorage</strong>
            <p>
              Saves key-value data directly in the current browser.
            </p>
          </article>
        </div>

        <p>
          Axios and LocalStorage serve different purposes.
          Axios communicates with servers, while LocalStorage
          stores data locally in the browser.
        </p>

        <h3>Why is Axios not required right now?</h3>

        <p>
          Dayflow currently works as a frontend-only application.
          Its tasks, habits, notes and profile information are
          saved locally. Since the application does not currently
          communicate with a backend API, Axios is not required
          for these features.
        </p>
      </section>

      {/* 11 AI TOOLS */}
      <section className="guide-section" id="ai-tools">
        <div className="guide-section-title">
          <Sparkles size={22} />
          <div>
            <p>11 / DEVELOPMENT SUPPORT</p>
            <h2>AI Tools and Assistance</h2>
          </div>
        </div>

        <h3>ChatGPT</h3>

        <p>
          ChatGPT was used as a learning and development assistant
          during the project. It helped explain React concepts,
          clarify errors, understand component communication,
          review code and troubleshoot implementation issues.
        </p>

        <ul>
          <li>Understanding React Hooks, props and state.</li>
          <li>Learning component organisation and CSS structure.</li>
          <li>Understanding error messages and debugging steps.</li>
          <li>Reviewing task operations and LocalStorage logic.</li>
          <li>Learning responsive CSS and testing approaches.</li>
        </ul>

        <h3>How I used AI during development</h3>

        <p>
          AI assistance was used to understand concepts and solve
          problems step by step. The aim was to understand the
          implementation rather than blindly copy code.
        </p>

        <p>
          ChatGPT served as a supporting learning tool during
          development, while the project implementation was
          developed and tested in VS Code.
        </p>
      </section>

      {/* 12 LEARNINGS */}
      <section className="guide-section" id="learnings">
        <div className="guide-section-title">
          <GraduationCap size={22} />
          <div>
            <p>12 / MY DEVELOPMENT JOURNEY</p>
            <h2>What I Learned</h2>
          </div>
        </div>

        <h3>React development</h3>

        <ul>
          <li>How to divide a website into reusable components.</li>
          <li>How parent and child components communicate using props.</li>
          <li>How to manage changing information using useState.</li>
          <li>How to perform side effects using useEffect.</li>
          <li>How to render lists and use stable keys.</li>
          <li>How to handle forms and user interactions.</li>
          <li>How to update arrays and objects without mutating state.</li>
          <li>How to share state between components.</li>
        </ul>

        <h3>JavaScript and application logic</h3>

        <ul>
          <li>Using map(), filter() and includes() with arrays.</li>
          <li>Using the spread operator to create updated objects.</li>
          <li>Using conditions to classify tasks and display pages.</li>
          <li>Working with date strings and date utility functions.</li>
          <li>Calculating progress from task completion data.</li>
          <li>Handling user events and form submissions.</li>
        </ul>

        <h3>CSS and responsive design</h3>

        <ul>
          <li>Using Flexbox and CSS Grid for page layouts.</li>
          <li>Creating reusable visual styles.</li>
          <li>Using media queries for mobile and tablet screens.</li>
          <li>Testing the layout on a real phone.</li>
          <li>Fixing overflow, spacing and alignment issues.</li>
        </ul>

        <h3>Problem-solving</h3>

        <ul>
          <li>Reading browser console errors.</li>
          <li>Checking imports and exports when a page fails to render.</li>
          <li>Matching CSS class names with JSX className values.</li>
          <li>Debugging state and LocalStorage persistence.</li>
          <li>Testing features after making changes.</li>
        </ul>
      </section>

      {/* 13 COMMON MISTAKES */}
      <section className="guide-section" id="mistakes">
        <div className="guide-section-title">
          <Bug size={22} />
          <div>
            <p>13 / DEBUGGING EXPERIENCE</p>
            <h2>Common Mistakes and Solutions</h2>
          </div>
        </div>

        <div className="guide-mistake">
          <h3>1. Invalid Hook Call</h3>
          <p><strong>Problem:</strong> useState or useEffect was called outside a React function component.</p>
          <p><strong>Why it happens:</strong> React Hooks must be called at the top level of a function component or custom Hook.</p>
          <p><strong>Solution:</strong> Place Hooks inside the component function, before the return statement. Do not call them inside loops or conditions.</p>
        </div>

        <div className="guide-mistake">
          <h3>2. Blank screen after an error</h3>
          <p><strong>Problem:</strong> The page became blank after a component or import error.</p>
          <p><strong>Why it happens:</strong> A JavaScript error can prevent React from rendering the application.</p>
          <p><strong>Solution:</strong> Check the browser console and terminal. Verify import paths, component names, exports and JSX syntax.</p>
        </div>

        <div className="guide-mistake">
          <h3>3. Incorrect icon imports</h3>
          <p><strong>Problem:</strong> An icon was imported with an incorrect name.</p>
          <p><strong>Why it happens:</strong> Import names are case-sensitive and must match the icon library exports.</p>
          <p><strong>Solution:</strong> Check the exact Lucide React icon name, such as CalendarDays instead of CalenderDays.</p>
        </div>

        <div className="guide-mistake">
          <h3>4. Lowercase React component names</h3>
          <p><strong>Problem:</strong> A lowercase custom component tag was treated as an unknown HTML element.</p>
          <p><strong>Why it happens:</strong> Custom React component names must begin with an uppercase letter.</p>
          <p><strong>Solution:</strong> Use the correctly capitalised component name.</p>
        </div>

        <div className="guide-mistake">
          <h3>5. Missing or incorrect exports</h3>
          <p><strong>Problem:</strong> A component could not be imported by another file.</p>
          <p><strong>Why it happens:</strong> The component was not exported, or the import style did not match the export style.</p>
          <p><strong>Solution:</strong> Match export default with a default import, or use matching named exports and imports.</p>
        </div>

        <div className="guide-mistake">
          <h3>6. CSS class name mismatch</h3>
          <p><strong>Problem:</strong> A component rendered, but its expected styling did not appear.</p>
          <p><strong>Why it happens:</strong> The className in JSX and the selector in CSS did not match.</p>
          <p><strong>Solution:</strong> Compare spelling and capitalisation in both files.</p>
        </div>

        <div className="guide-mistake">
          <h3>7. State changes not appearing correctly</h3>
          <p><strong>Problem:</strong> Updating a task did not update the UI as expected.</p>
          <p><strong>Why it happens:</strong> State may have been changed directly instead of creating a new array or object.</p>
          <p><strong>Solution:</strong> Use state setter functions with map(), filter() and the spread operator.</p>
        </div>

        <div className="guide-mistake">
          <h3>8. Data disappearing after refresh</h3>
          <p><strong>Problem:</strong> Data stored only in component state disappeared after refreshing.</p>
          <p><strong>Why it happens:</strong> React state is in-memory state and resets when the page reloads.</p>
          <p><strong>Solution:</strong> Load saved values from LocalStorage when initialising state and save changes using useEffect.</p>
        </div>

        <div className="guide-mistake">
          <h3>9. Form submission refreshing the page</h3>
          <p><strong>Problem:</strong> Form submission caused an unwanted page reload.</p>
          <p><strong>Why it happens:</strong> HTML forms submit using their default browser behaviour.</p>
          <p><strong>Solution:</strong> Use event.preventDefault() inside the form's onSubmit handler.</p>
        </div>

        <div className="guide-mistake">
          <h3>10. Date formatting and comparisons</h3>
          <p><strong>Problem:</strong> Dates appeared in the wrong format or tasks appeared under the wrong date.</p>
          <p><strong>Why it happens:</strong> Date objects and date strings are different representations.</p>
          <p><strong>Solution:</strong> Use a consistent date format and date-fns for formatting and calculations.</p>
        </div>

        <div className="guide-mistake">
          <h3>11. Vite development server already running</h3>
          <p><strong>Problem:</strong> Vite reported that another development process was already running.</p>
          <p><strong>Why it happens:</strong> An earlier Vite process was still using the project's development server.</p>
          <p><strong>Solution:</strong> Stop the old process or terminal before starting the development server again.</p>
        </div>

        <div className="guide-mistake">
          <h3>12. Mobile layout problems</h3>
          <p><strong>Problem:</strong> Elements overflowed or did not fit on a phone screen.</p>
          <p><strong>Why it happens:</strong> Fixed widths, large padding or desktop-only layouts can cause horizontal overflow.</p>
          <p><strong>Solution:</strong> Use flexible widths, media queries, wrapping and horizontal scrolling only where needed. Test on an actual phone.</p>
        </div>
      </section>

      {/* 14 LIMITATIONS */}
      <section className="guide-section" id="limitations">
        <div className="guide-section-title">
          <Lightbulb size={22} />
          <div>
            <p>14 / WHAT COMES NEXT</p>
            <h2>Limitations and Future Scope</h2>
          </div>
        </div>

        <h3>Current limitations</h3>

        <ul>
          <li>No backend or database is connected.</li>
          <li>There is no real user authentication or account system.</li>
          <li>Data is stored only in the current browser's LocalStorage.</li>
          <li>Data does not automatically synchronise between devices.</li>
          <li>Clearing browser storage can remove saved application data.</li>
          <li>There are no server-based backups or multi-user features.</li>
          <li>Axios is installed but is not currently used for API requests.</li>
        </ul>

        <h3>Possible future improvements</h3>

        <ul>
          <li>Backend and database integration.</li>
          <li>Secure user registration and login.</li>
          <li>Cloud synchronisation between devices.</li>
          <li>Notifications and reminders.</li>
          <li>Export and import of task data.</li>
          <li>More advanced productivity analytics.</li>
          <li>Automated testing and improved accessibility.</li>
        </ul>
      </section>

      {/* 15 GLOSSARY */}
      <section className="guide-section" id="glossary">
        <div className="guide-section-title">
          <BookOpen size={22} />
          <div>
            <p>15 / QUICK REFERENCE</p>
            <h2>Technical Glossary</h2>
          </div>
        </div>

        <div className="guide-glossary">
          <p><strong>Component:</strong> A reusable part of a React interface.</p>

          <p><strong>Props:</strong> Data or functions passed from a parent component to a child.</p>

          <p><strong>State:</strong> Information managed by a component that can change.</p>

          <p><strong>Hook:</strong> A React function that provides features such as state and effects.</p>

          <p><strong>useState:</strong> A Hook for storing and updating component state.</p>

          <p><strong>useEffect:</strong> A Hook for synchronising with external systems or performing side effects.</p>

          <p><strong>JSX:</strong> A JavaScript syntax extension used to describe UI.</p>

          <p><strong>Render:</strong> The process of producing the UI from a component.</p>

          <p><strong>Event handler:</strong> A function that responds to user actions.</p>

          <p><strong>Conditional rendering:</strong> Displaying UI based on a condition.</p>

          <p><strong>LocalStorage:</strong> Browser storage for string key-value data.</p>

          <p><strong>Axios:</strong> A JavaScript library for making HTTP requests.</p>

          <p><strong>API:</strong> An interface that allows different software applications to communicate.</p>

          <p><strong>Responsive design:</strong> Designing a layout that adapts to different screen sizes.</p>

          <p><strong>Dependency array:</strong> The list of values that controls when an effect runs.</p>

          <p><strong>Immutable update:</strong> Creating a new array or object rather than changing existing state directly.</p>

          <p><strong>Build:</strong> Preparing application files for deployment.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="guide-footer">
        <span>DAYFLOW · PROJECT DOCUMENTATION</span>

        <h2>Plan better. Stay focused. Make every day count.</h2>

        <p>
          A practical project built through learning,
          implementation and problem-solving.
        </p>
      </footer>

    </main>
  );
}

export default ProjectGuide;