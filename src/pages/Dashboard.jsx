import { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  // Load appointments when the component mounts
  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    setAppointments(savedAppointments);
  }, []);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      const updatedAppointments = appointments.filter(app => app.id !== id);
      setAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    }
  };

  return (
    <div className="dashboard-container">
      <h1>My Appointments</h1>

      {appointments.length === 0 ? (
        <div className="no-appointments">
          <p>You have no upcoming appointments.</p>
        </div>
      ) : (
        <div className="appointments-list">
          {appointments.map(app => (
            <div key={app.id} className="appointment-card">
              <div className="appointment-details">
                <h3>{app.doctorName}</h3>
                <p className="specialty">{app.doctorSpecialty}</p>
                <div className="time-info">
                  <span className="date">📅 {app.date}</span>
                  <span className="time">⏰ {app.time}</span>
                </div>
                <p className="patient-name"><strong>Patient:</strong> {app.patientName}</p>
              </div>
              <button 
                className="cancel-btn" 
                onClick={() => handleCancel(app.id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
