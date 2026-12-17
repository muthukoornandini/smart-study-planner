
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API_URL from "../api";

function EditSession() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: "",
        topic: "",
        studyDate: "",
        duration: "",
        reminderTime: "",
        status: "Pending"
    });

    const [hour, setHour] = useState("10");
    const [minute, setMinute] = useState("00");
    const [period, setPeriod] = useState("AM");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const response = await fetch(`${API_URL}/sessions`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const sessions = await response.json();

                if (response.ok) {
                    const session = sessions.find(
                        item => item._id === id
                    );

                    if (session) {
                        const [hours, minutes] =
                            session.reminderTime.split(":");

                        let displayHour = Number(hours);
                        const displayPeriod = displayHour >= 12 ? "PM" : "AM";

                        displayHour = displayHour % 12 || 12;

                        setHour(String(displayHour).padStart(2, "0"));
                        setMinute(minutes);
                        setPeriod(displayPeriod);

                        setFormData({
                            subject: session.subject,
                            topic: session.topic,
                            studyDate: session.studyDate.split("T")[0],
                            duration: session.duration,
                            reminderTime: session.reminderTime,
                            status: session.status
                        });
                    } else {
                        setMessage("Study session not found");
                    }
                } else {
                    setMessage(sessions.message || "Unable to load session");
                }
            } catch (error) {
                setMessage("Unable to connect to server");
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchSession();
        } else {
            navigate("/login");
        }
    }, [id, token, navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        let hours = Number(hour);

        if (period === "PM" && hours !== 12) {
            hours += 12;
        }

        if (period === "AM" && hours === 12) {
            hours = 0;
        }

        const reminderTime =
            `${String(hours).padStart(2, "0")}:${minute}`;

        setSaving(true);

        try {
            const response = await fetch(`${API_URL}/sessions/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    duration: Number(formData.duration),
                    reminderTime
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Study session updated successfully!");
                navigate("/dashboard");
            } else {
                setMessage(data.message || "Unable to update session");
            }
        } catch (error) {
            setMessage("Unable to connect to server");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="form-page">
                <div className="form-card">
                    <p>Loading study session...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="form-page">
            <div className="form-card">

                <div className="form-header">
                    <div className="form-icon">✏️</div>
                    <p className="eyebrow">MANAGE YOUR LEARNING</p>
                    <h1>Edit Study Session</h1>
                    <p>Update your study schedule and details.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Topic</label>
                        <input
                            type="text"
                            name="topic"
                            placeholder="Enter topic"
                            value={formData.topic}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Study Date</label>
                        <input
                            type="date"
                            name="studyDate"
                            value={formData.studyDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Duration (minutes)</label>
                        <input
                            type="number"
                            name="duration"
                            placeholder="Enter duration"
                            min="1"
                            value={formData.duration}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Reminder Time</label>

                        <div className="time-select-group">
                            <select
                                value={hour}
                                onChange={(e) => setHour(e.target.value)}
                            >
                                {Array.from({ length: 12 }, (_, i) => {
                                    const value = String(i + 1).padStart(2, "0");

                                    return (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    );
                                })}
                            </select>

                            <span>:</span>

                            <select
                                value={minute}
                                onChange={(e) => setMinute(e.target.value)}
                            >
                                {Array.from({ length: 60 }, (_, i) => {
                                    const value = String(i).padStart(2, "0");

                                    return (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    );
                                })}
                            </select>

                            <select
                                value={period}
                                onChange={(e) => setPeriod(e.target.value)}
                            >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Session Status</label>

                        <select
                            className="status-select"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    {message && (
                        <p className="error-message">{message}</p>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Update Session"}
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate("/dashboard")}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditSession;
