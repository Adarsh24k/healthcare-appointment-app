import './DoctorCard.css';

function DoctorCard({ doctor, onBook }) {
  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} className="doctor-image" />
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="specialty">{doctor.specialty}</p>
        <button className="book-btn" onClick={() => onBook(doctor)}>
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;
