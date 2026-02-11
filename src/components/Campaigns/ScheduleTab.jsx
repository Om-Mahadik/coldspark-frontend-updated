import React, { useEffect, useState } from "react";
import "./ScheduleTab.css";
import { updateCampaign } from "../../services/campaignService";

const ScheduleTab = ({ campaign }) => {
  const schedule = campaign?.schedule || {};

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [selectedDays, setSelectedDays] = useState([]);
  const [saving, setSaving] = useState(false);

  const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Load campaign schedule into state
  useEffect(() => {
    if (!campaign) return;

    setStartDate(
      schedule.startDate
        ? new Date(schedule.startDate).toISOString().split("T")[0]
        : ""
    );

    setEndDate(
      schedule.endDate
        ? new Date(schedule.endDate).toISOString().split("T")[0]
        : ""
    );

    setStartTime(schedule.startTime || "");
    setEndTime(schedule.endTime || "");
    setSelectedDays(schedule.daysOfWeek || []);
  }, [campaign]);

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  /* ================= SAVE HANDLER ================= */

  const handleSaveSchedule = async () => {
    if (!campaign?._id) return;

    setSaving(true);

    try {
      await updateCampaign(campaign._id, {
        schedule: {
          startDate: startDate || null,
          endDate: endDate || null,
          startTime,
          endTime,
          daysOfWeek: selectedDays,
        },
      });

      alert("Schedule saved successfully ✅");
    } catch (err) {
      console.error("Failed to save schedule:", err);
      alert("Failed to save schedule ❌");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="schedule-container">
      <div className="picker-row">
        {/* Set Date */}
        <div className="picker-card">
          <h3 className="section-title">Set Date</h3>

          <div className="card-content">
            <div className="input-group">
              <span className="icon">📅</span>
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="chip-input start-chip"
              />
            </div>

            <div className="vertical-line" />

            <div className="input-group">
              <span className="icon">📅</span>
              <label>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="chip-input end-chip"
              />
            </div>
          </div>
        </div>

        {/* Set Time */}
        <div className="picker-card">
          <h3 className="section-title">Set Time</h3>

          <div className="card-content">
            <div className="input-group">
              <span className="icon">🕒</span>
              <label>Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="chip-input start-chip"
              />
            </div>

            <div className="vertical-line" />

            <div className="input-group">
              <span className="icon">🕒</span>
              <label>End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="chip-input end-chip"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Select Days */}
      <div className="days-section">
        <h3 className="section-title">Select Days</h3>
        <div className="days-card">
          {allDays.map((day) => (
            <button
              key={day}
              className={`day-chip ${
                selectedDays.includes(day) ? "active" : ""
              }`}
              onClick={() => toggleDay(day)}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* SAVE BUTTON */}
      <div style={{ marginTop: "24px", textAlign: "right" }}>
        <button
          onClick={handleSaveSchedule}
          disabled={saving}
          className="save-schedule-btn"
        >
          {saving ? "Saving..." : "Save Schedule"}
        </button>
      </div>
    </div>
  );
};

export default ScheduleTab;
