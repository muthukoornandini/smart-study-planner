
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../api";

function Dashboard() {
    const navigate = useNavigate();

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const today = new Date().toLocaleDateString("en-CA");
    const currentTime = new Date().toTimeString().slice(0, 5);

    // Convert 24-hour time into 12-hour AM/PM format
    const formatTime = (time) => {
        if (!time) return "";
        const [hours, minutes] = time.split(":");
        const date = new Date();
        date.setHours(Number(hours), Number(minutes));
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

    useEffect(() => {
        const fetchSessions = async () => {
            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await fetch(`${API_URL}/sessions`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    setSessions(data);
                } else {
                    setMessage(data.message || "Unable to load sessions");
                }
            } catch (error) {
                setMessage("Unable to connect to server");
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, [token, navigate]);

    const dateKey = (date) => String(date).slice(0, 10);

    const todaySessions = sessions.filter(
        (session) => dateKey(session.studyDate) === today
    );

    const overdueSessions = sessions.filter(
        (session) =>
            dateKey(session.studyDate) < today &&
            session.status === "Pending"
    );

    const upcomingSessions = sessions.filter(
        (session) => dateKey(session.studyDate) > today
    );

    const completedSessions = todaySessions.filter(
        (session) => session.status === "Completed"
    );

    const completedMinutes = completedSessions.reduce(
        (total, session) => total + Number(session.duration),
        0
    );

    const progress = todaySessions.length
        ? Math.round((completedSessions.length / todaySessions.length) * 100)
        : 0;

    const getReminder = (session) => {
        if (session.status === "Completed") return "Completed";

        if (dateKey(session.studyDate) < today) return "Overdue";

        if (
            dateKey(session.studyDate) === today &&
            session.reminderTime <= currentTime
        ) {
            return "Due Now";
        }

        return "Upcoming";
    };

    const updateStatus = async (id) => {
        try {
            const response = await fetch(`${API_URL}/sessions/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status: "Completed" })
            });

            if (response.ok) {
                setSessions((previous) =>
                    previous.map((session) =>
                        session._id === id
                            ? { ...session, status: "Completed" }
                            : session
                    )
                );
            } else {
                alert("Unable to update session");
            }
        } catch (error) {
            alert("Unable to connect to server");
        }
    };

    // Delete study session
    const deleteSession = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this study session?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`${API_URL}/sessions/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                setSessions((previous) =>
                    previous.filter((session) => session._id !== id)
                );
                alert("Study session deleted successfully!");
            } else {
                alert("Unable to delete study session");
            }
        } catch (error) {
            alert("Unable to connect to server");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const SessionCard = ({ session }) => {
        const reminder = getReminder(session);

        return (
            <div className="session-card">
                <div className="session-info">
                    <div className="session-icon">📚</div>
                    <div>
                        <h3>{session.subject}</h3>
                        <p>{session.topic}</p>
                    </div>
                </div>

                <div className="session-details">
                    <span>📅 {dateKey(session.studyDate)}</span>
                    <span>⏱ {session.duration} minutes</span>
                    <span>🔔 {formatTime(session.reminderTime)}</span>
                </div>

                <div className="session-actions">
                    <span className={`status ${reminder.toLowerCase().replace(" ", "-")}`}>
                        {reminder}
                    </span>

                    <button
                        className="edit-button"
                        onClick={() => navigate(`/edit-session/${session._id}`)}
                    >
                        Edit
                    </button>

                    <button
                        className="delete-button"
                        onClick={() => deleteSession(session._id)}
                    >
                        Delete
                    </button>

                    {session.status === "Pending" && (
                        <button
                            className="complete-button"
                            onClick={() => updateStatus(session._id)}
                        >
                            Mark Completed
                        </button>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="brand">
                    <span className="brand-icon">✦</span>
                    <span>StudyFlow</span>
                </div>

                <p className="sidebar-label">WORKSPACE</p>

                <button className="sidebar-link active">
                    <span>▦</span> Dashboard
                </button>

                <button
                    className="sidebar-link"
                    onClick={() => navigate("/add-session")}
                >
                    <span>＋</span> Add Study Session
                </button>

                <div className="sidebar-bottom">
                    <div className="profile">
                        <div className="avatar">
                            {(user.name || "S").charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{user.name || "Student"}</strong>
                            <small>Student account</small>
                        </div>
                    </div>

                    <button className="logout-button" onClick={logout}>
                        ↪ Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="eyebrow">YOUR LEARNING SPACE</p>
                        <h1>Welcome back, {user.name || "Student"}! 👋</h1>
                        <p className="header-subtitle">
                            Stay focused. Make today a productive day.
                        </p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={() => navigate("/add-session")}
                    >
                        + Add New Session
                    </button>
                </header>

                <section className="stats-grid">
                    <div className="stat-card purple">
                        <div className="stat-top">
                            <span>Today's Sessions</span>
                            <span className="stat-icon">📖</span>
                        </div>
                        <h2>{todaySessions.length}</h2>
                        <p>Scheduled for today</p>
                    </div>

                    <div className="stat-card green">
                        <div className="stat-top">
                            <span>Completed Sessions</span>
                            <span className="stat-icon">✓</span>
                        </div>
                        <h2>{completedSessions.length}</h2>
                        <p>Sessions completed today</p>
                    </div>

                    <div className="stat-card blue">
                        <div className="stat-top">
                            <span>Study Time</span>
                            <span className="stat-icon">◷</span>
                        </div>
                        <h2>{completedMinutes} <small>min</small></h2>
                        <p>Total completed study time</p>
                    </div>

                    <div className="stat-card orange">
                        <div className="stat-top">
                            <span>Overdue Sessions</span>
                            <span className="stat-icon">!</span>
                        </div>
                        <h2>{overdueSessions.length}</h2>
                        <p>Pending from previous days</p>
                    </div>
                </section>

                <section className="progress-panel">
                    <div className="section-heading">
                        <div>
                            <h2>Daily Progress</h2>
                            <p>Track your study goals for today.</p>
                        </div>
                        <strong>{progress}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    <p className="progress-caption">
                        {completedSessions.length} of {todaySessions.length} sessions completed
                    </p>
                </section>

                {message && <p className="error-message">{message}</p>}

                {loading ? (
                    <p className="empty-state">Loading your study sessions...</p>
                ) : (
                    <>
                        <section className="sessions-section">
                            <div className="section-heading">
                                <div>
                                    <h2>Today's Study Schedule</h2>
                                    <p>Your planned learning activities.</p>
                                </div>
                                <button
                                    className="text-button"
                                    onClick={() => navigate("/add-session")}
                                >
                                    + Add Session
                                </button>
                            </div>

                            {todaySessions.length === 0 ? (
                                <div className="empty-state">
                                    <span>📅</span>
                                    <h3>No sessions scheduled today</h3>
                                    <p>Add a study session to organize your day.</p>
                                    <button
                                        className="primary-button"
                                        onClick={() => navigate("/add-session")}
                                    >
                                        Create Study Session
                                    </button>
                                </div>
                            ) : (
                                todaySessions.map((session) => (
                                    <SessionCard key={session._id} session={session} />
                                ))
                            )}
                        </section>

                        <section className="sessions-section">
                            <div className="section-heading">
                                <div>
                                    <h2>Overdue Sessions</h2>
                                    <p>Pending sessions from previous dates.</p>
                                </div>
                            </div>

                            {overdueSessions.length === 0 ? (
                                <p className="empty-small">You're all caught up. No overdue sessions!</p>
                            ) : (
                                overdueSessions.map((session) => (
                                    <SessionCard key={session._id} session={session} />
                                ))
                            )}
                        </section>

                        <section className="sessions-section">
                            <div className="section-heading">
                                <div>
                                    <h2>Upcoming Sessions</h2>
                                    <p>Prepare for your next study activities.</p>
                                </div>
                            </div>

                            {upcomingSessions.length === 0 ? (
                                <p className="empty-small">No upcoming sessions scheduled.</p>
                            ) : (
                                upcomingSessions.map((session) => (
                                    <SessionCard key={session._id} session={session} />
                                ))
                            )}
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default Dashboard;
