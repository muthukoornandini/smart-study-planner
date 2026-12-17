
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../api";

function AddSession() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: "",
        topic: "",
        studyDate: "",
        duration: "",
        reminderTime: ""
    });

    const [hour, setHour] = useState("10");
    const [minute, setMinute] = useState("00");
    const [period, setPeriod] = useState("AM");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!token) {
            navigate("/login");
            return;
        }

        // Convert AM/PM into 24-hour format for the backend
        let hours = Number(hour);

        if (period === "PM" && hours !== 12) {
            hours += 12;
        }

        if (period === "AM" && hours === 12) {
            hours = 0;
        }

        const reminderTime =
            `${String(hours).padStart(2, "0")}:${minute}`;

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/sessions`, {
                method: "POST",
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
                alert("Study session added successfully!");
                navigate("/dashboard");
            } else {
                setMessage(data.message || "Unable to add study session");
            }
        } catch (error) {
            setMessage("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page">
            <div className="form-card">
                <div className="form-header">
                    <div className="form-icon">📚</div>
                    <p className="eyebrow">PLAN YOUR LEARNING</p>
                    <h1>Add Study Session</h1>
                    <p>Organize your next study activity.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="e.g. Mathematics"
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
                            placeholder="e.g. Probability and Statistics"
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
                            placeholder="e.g. 60"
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

                    {message && (
                        <p className="error-message">{message}</p>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Session"}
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

export default AddSession;
