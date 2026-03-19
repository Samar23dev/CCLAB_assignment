import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import Header from '../components/Header';

export default function Admin() {
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState({ text: '', color: 'red' });
  const [formData, setFormData] = useState({
    name: '',
    imageUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
  });

  const fetchDoctors = async () => {
    const { data, error } = await supabase.from('doctors').select('*');
    if (error) {
      console.error('Error fetching doctors:', error);
      setMessage({ text: 'Error loading doctors for management.', color: 'red' });
    } else {
      setDoctors(data || []);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setMessage({ text: '', color: 'red' });

    const { error } = await supabase.from('doctors').insert([{
      name: formData.name,
      image_url: formData.imageUrl,
      linkedin_url: formData.linkedinUrl,
      instagram_url: formData.instagramUrl,
    }]);

    if (error) {
      console.error('Error adding doctor:', error);
      setMessage({ text: 'Error adding doctor: ' + error.message, color: 'red' });
    } else {
      setMessage({ text: 'Doctor added successfully!', color: 'green' });
      setFormData({ name: '', imageUrl: '', linkedinUrl: '', instagramUrl: '' });
      fetchDoctors();
    }
  };

  const handleDeleteDoctor = async (doctorId) => {
    setMessage({ text: '', color: 'red' });
    const { error } = await supabase.from('doctors').delete().eq('id', doctorId);

    if (error) {
      console.error('Error deleting doctor:', error);
      setMessage({ text: 'Error deleting doctor: ' + error.message, color: 'red' });
    } else {
      setMessage({ text: 'Doctor deleted successfully!', color: 'green' });
      fetchDoctors();
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h2>Admin Panel</h2>
        {message.text && (
          <p id="admin-message" style={{ color: message.color }}>{message.text}</p>
        )}

        <h3>Add New Doctor</h3>
        <form id="add-doctor-form" onSubmit={handleAddDoctor}>
          <input
            type="text"
            name="name"
            placeholder="Doctor Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="linkedinUrl"
            placeholder="LinkedIn URL"
            value={formData.linkedinUrl}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="instagramUrl"
            placeholder="Instagram URL"
            value={formData.instagramUrl}
            onChange={handleInputChange}
          />
          <button type="submit">Add Doctor</button>
        </form>

        <h3>Manage Doctors</h3>
        <div id="doctors-list">
          {doctors.length === 0 ? (
            <p>No doctors added yet.</p>
          ) : (
            doctors.map((doctor) => (
              <div className="doctor-item" key={doctor.id}>
                <img src={doctor.image_url} alt={doctor.name} />
                <h4>{doctor.name}</h4>
                <p>LinkedIn: <a href={doctor.linkedin_url} target="_blank" rel="noopener noreferrer">Link</a></p>
                <p>Instagram: <a href={doctor.instagram_url} target="_blank" rel="noopener noreferrer">Link</a></p>
                <button onClick={() => handleDeleteDoctor(doctor.id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
