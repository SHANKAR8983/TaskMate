
import { useEffect, useMemo, useState } from "react";

import {
    LayoutDashboard,
    ListTodo,
    CalendarDays,
    Plus,
    Search,
    CheckCircle2,
    Clock3,
    Circle,
    Trash2,
    BookOpen,
    X,
    Pencil,
    RefreshCw
} from "lucide-react";

import API from "./services/api";
import "./App.css";

// Initial form values
const emptyForm = {
    title: "",
    description: "",
    subject: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
};

function App() {
    // ---------------- STATE MANAGEMENT ----------------

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const [form, setForm] = useState(emptyForm);

    // ---------------- GET ALL TASKS ----------------

    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/");

            const receivedTasks = response.data.data;

            if (!Array.isArray(receivedTasks)) {
                throw new Error("Invalid task data received from backend");
            }

            setTasks(receivedTasks);
        } catch (err) {
            console.error("Fetch tasks error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to fetch tasks. Check your backend server."
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch tasks when component loads
    useEffect(() => {
        fetchTasks();
    }, []);

    // ---------------- DASHBOARD STATISTICS ----------------

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const progressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    // ---------------- SEARCH AND FILTER ----------------

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch =
                (task.title || "").toLowerCase().includes(search.toLowerCase()) ||
                (task.subject || "").toLowerCase().includes(search.toLowerCase());

            const matchesFilter =
                filter === "All" || task.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [tasks, search, filter]);

    // ---------------- OPEN ADD TASK FORM ----------------

    const openAddForm = () => {
        setEditingTask(null);
        setForm({ ...emptyForm });
        setError("");
        setMessage("");
        setShowForm(true);
    };

    // ---------------- OPEN EDIT TASK FORM ----------------

    const openEditForm = (task) => {
        setEditingTask(task);

        setForm({
            title: task.title || "",
            description: task.description || "",
            subject: task.subject || "",
            priority: task.priority || "Medium",
            status: task.status || "Pending",
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().slice(0, 10)
                : ""
        });

        setError("");
        setMessage("");
        setShowForm(true);
    };

    // ---------------- CREATE / UPDATE TASK ----------------

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const taskData = {
                title: form.title.trim(),
                description: form.description.trim(),
                subject: form.subject.trim(),
                priority: form.priority,
                status: form.status,
                dueDate: form.dueDate
            };

            if (!taskData.title || !taskData.subject || !taskData.dueDate) {
                setError("Please fill all required fields.");
                return;
            }

            if (editingTask) {
                // PUT API - Update existing task
                await API.put(`/${editingTask._id}`, taskData);
                setMessage("Task updated successfully!");
            } else {
                // POST API - Create new task
                await API.post("/", taskData);
                setMessage("Task created successfully!");
            }

            await fetchTasks();

            setForm({ ...emptyForm });
            setEditingTask(null);
            setShowForm(false);
        } catch (err) {
            console.error("Save task error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save task. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // ---------------- PATCH TASK STATUS ----------------

    const handleStatusChange = async (id, newStatus) => {
        try {
            setError("");
            setMessage("");

            await API.patch(`/${id}/status`, {
                status: newStatus
            });

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === id
                        ? { ...task, status: newStatus }
                        : task
                )
            );

            setMessage("Task status updated successfully!");
        } catch (err) {
            console.error("Update status error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update task status."
            );
        }
    };

    // ---------------- DELETE TASK ----------------

    const handleDeleteTask = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setMessage("");

            await API.delete(`/${id}`);

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== id)
            );

            setMessage("Task deleted successfully!");
        } catch (err) {
            console.error("Delete task error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete task."
            );
        }
    };

    // ---------------- FORMAT DATE ----------------

    const formatDate = (date) => {
        if (!date) return "No due date";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    // ---------------- CLOSE FORM ----------------

    const closeForm = () => {
        setShowForm(false);
        setEditingTask(null);
        setForm({ ...emptyForm });
        setError("");
    };

    // ---------------- UI ----------------

    return (
        <div className="app-container">

            {/* SIDEBAR */}

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">
                        <CheckCircle2 size={25} />
                    </div>
                    <h2>TaskMate</h2>
                </div>

                <p className="menu-heading">MENU</p>

                <nav className="navigation">
                    <button
                        className="nav-item active"
                        onClick={() => setFilter("All")}
                    >
                        <LayoutDashboard size={19} />
                        Dashboard
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => setFilter("All")}
                    >
                        <ListTodo size={19} />
                        All Tasks
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => setFilter("Pending")}
                    >
                        <CalendarDays size={19} />
                        Pending Tasks
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => setFilter("Completed")}
                    >
                        <CheckCircle2 size={19} />
                        Completed
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <BookOpen size={19} />
                    <span>Stay organized. Stay productive.</span>
                </div>
            </aside>

            {/* MAIN CONTENT */}

            <main className="main-content">

                {/* HEADER */}

                <header className="topbar">
                    <div>
                        <p className="welcome-text">Welcome back!</p>
                        <h1>My Dashboard</h1>
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                        <button
                            className="add-button"
                            onClick={fetchTasks}
                            disabled={loading}
                        >
                            <RefreshCw size={17} />
                            Refresh
                        </button>

                        <button
                            className="add-button"
                            onClick={openAddForm}
                        >
                            <Plus size={19} />
                            Add New Task
                        </button>
                    </div>
                </header>

                {/* INTRODUCTION */}

                <section className="dashboard-intro">
                    <div>
                        <h2>Manage your assignments</h2>
                        <p>
                            Keep track of your academic work and deadlines.
                        </p>
                    </div>
                </section>

                {/* NOTIFICATIONS */}

                {message && (
                    <div
                        style={{
                            padding: "12px",
                            marginTop: "15px",
                            color: "#15803d",
                            background: "#dcfce7",
                            borderRadius: "8px"
                        }}
                    >
                        {message}
                    </div>
                )}

                {error && (
                    <div
                        style={{
                            padding: "12px",
                            marginTop: "15px",
                            color: "#b91c1c",
                            background: "#fee2e2",
                            borderRadius: "8px"
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* STATISTICS */}

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <ListTodo size={23} />
                        </div>
                        <p>Total Tasks</p>
                        <h2>{totalTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock3 size={23} />
                        </div>
                        <p>Pending</p>
                        <h2>{pendingTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <Circle size={23} />
                        </div>
                        <p>In Progress</p>
                        <h2>{progressTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle2 size={23} />
                        </div>
                        <p>Completed</p>
                        <h2>{completedTasks}</h2>
                    </div>
                </section>

                {/* TASK SECTION */}

                <section className="task-section">

                    <div className="task-header">
                        <div>
                            <h2>My Tasks</h2>
                            <p>
                                Manage your assignments and activities.
                            </p>
                        </div>

                        <div className="search-box">
                            <Search size={18} />
                            <input
                                type="text"
                                placeholder="Search tasks..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* FILTER BUTTONS */}

                    <div className="filter-tabs">
                        {[
                            "All",
                            "Pending",
                            "In Progress",
                            "Completed"
                        ].map((status) => (
                            <button
                                key={status}
                                className={
                                    filter === status
                                        ? "filter active-filter"
                                        : "filter"
                                }
                                onClick={() => setFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>

                    {/* TASK LIST */}

                    <div className="task-list">
                        {loading ? (
                            <div className="empty-state">
                                <p>Loading tasks from MongoDB...</p>
                            </div>
                        ) : filteredTasks.length === 0 ? (
                            <div className="empty-state">
                                <ListTodo size={35} />
                                <h3>No tasks found</h3>
                                <p>
                                    Try another search or add a new task.
                                </p>
                            </div>
                        ) : (
                            filteredTasks.map((task) => (
                                <div
                                    className="task-card"
                                    key={task._id}
                                >
                                    {/* TASK INFORMATION */}

                                    <div className="task-info">
                                        <h3>{task.title}</h3>
                                        <p>{task.subject}</p>

                                        <div className="task-meta">
                                            <span
                                                className={`priority ${(task.priority || "Medium").toLowerCase()}`}
                                            >
                                                {task.priority} Priority
                                            </span>

                                            <span className="due-date">
                                                <CalendarDays size={15} />
                                                {formatDate(task.dueDate)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* TASK ACTIONS */}

                                    <div className="task-actions">
                                        <select
                                            value={task.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    task._id,
                                                    e.target.value
                                                )
                                            }
                                            className="status-select"
                                            aria-label={`Status of ${task.title}`}
                                        >
                                            <option value="Pending">
                                                Pending
                                            </option>
                                            <option value="In Progress">
                                                In Progress
                                            </option>
                                            <option value="Completed">
                                                Completed
                                            </option>
                                        </select>

                                        <button
                                            className="edit-button"
                                            onClick={() => openEditForm(task)}
                                            aria-label={`Edit ${task.title}`}
                                            title="Edit task"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDeleteTask(task._id)
                                            }
                                            aria-label={`Delete ${task.title}`}
                                            title="Delete task"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </main>

            {/* ADD / EDIT TASK MODAL */}

            {showForm && (
                <div className="modal-overlay">
                    <div className="modal">

                        {/* MODAL HEADER */}

                        <div className="modal-header">
                            <h2>
                                {editingTask ? "Edit Task" : "Add New Task"}
                            </h2>

                            <button
                                className="close-button"
                                onClick={closeForm}
                                aria-label="Close form"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        {/* FORM */}

                        <form onSubmit={handleSubmit}>
                            <label>Task Title</label>
                            <input
                                type="text"
                                placeholder="Enter task title"
                                value={form.title}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        title: e.target.value
                                    })
                                }
                                required
                            />

                            <label>Description</label>
                            <textarea
                                placeholder="Enter task description"
                                value={form.description}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        description: e.target.value
                                    })
                                }
                                rows="3"
                            />

                            <label>Subject</label>
                            <input
                                type="text"
                                placeholder="Enter subject"
                                value={form.subject}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        subject: e.target.value
                                    })
                                }
                                required
                            />

                            <label>Priority</label>
                            <select
                                value={form.priority}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        priority: e.target.value
                                    })
                                }
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>

                            <label>Status</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        status: e.target.value
                                    })
                                }
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>

                            <label>Due Date</label>
                            <input
                                type="date"
                                value={form.dueDate}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        dueDate: e.target.value
                                    })
                                }
                                required
                            />

                            {/* SUBMIT BUTTON */}

                            <button
                                type="submit"
                                className="add-button submit-button"
                                disabled={saving}
                            >
                                {saving ? (
                                    "Please wait..."
                                ) : (
                                    <>
                                        <Plus size={18} />
                                        {editingTask
                                            ? "Update Task"
                                            : "Create Task"}
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
