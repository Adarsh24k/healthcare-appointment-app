import { useState } from 'react';
import { doctors } from '../data/doctors';
import DoctorCard from '../components/DoctorCard';
import BookingModal from '../components/BookingModal';
import './Home.css';

function Home() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleCloseModal = () => {
    setSelectedDoctor(null);
  };

  const handleSaveAppointment = (newAppointment) => {
    // Read existing appointments from local storage
    const existingAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    
    // Add new appointment
    const updatedAppointments = [...existingAppointments, newAppointment];
    
    // Save back to local storage
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    
    alert("Appointment booked successfully!");
    setSelectedDoctor(null); // Close modal
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Find Your Doctor</h1>
        <p>Book an appointment with our specialist doctors today.</p>
      </header>

      <div className="doctors-grid">
        {doctors.map(doctor => (
          <DoctorCard 
            key={doctor.id} 
            doctor={doctor} 
            onBook={handleBookClick} 
          />
        ))}
      </div>

      {selectedDoctor && (
        <BookingModal 
          doctor={selectedDoctor} 
          onClose={handleCloseModal} 
          onSave={handleSaveAppointment}
        />
      )}
    </div>
  );
}

export default Home;
