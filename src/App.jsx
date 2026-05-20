import { useState } from 'react';
import './App.css';

const DEFAULT_DESTINATION = {
  name: 'Namsan Mountain',
  country: 'South Korea',
  type: 'Mountain',
  imageUrl: 'https://www.agoda.com/wp-content/uploads/2024/08/Namsan-Tower-during-autumn-in-Seoul-South-Korea.jpg'
};

const TRAVEL_TYPES = ['Beach', 'Mountain', 'City', 'Safari'];

// Icons extracted to constants for a cleaner JSX template
const LocationIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const EditIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

export default function App() {
  // State Management
  const [destination, setDestination] = useState(DEFAULT_DESTINATION);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: DEFAULT_DESTINATION.name,
    country: DEFAULT_DESTINATION.country,
    type: DEFAULT_DESTINATION.type
  });
  const [errors, setErrors] = useState({});

  // Handlers
  const handleOpenModal = () => {
    setFormData({
      name: destination.name,
      country: destination.country,
      type: destination.type
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field dynamically if it exists
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate inputs
    if (!formData.name.trim()) newErrors.name = 'Destination Name is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.type.trim()) newErrors.type = 'Travel Type is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Keep image URL fixed to the default and update only editable fields.
    setDestination({
      ...formData,
      imageUrl: DEFAULT_DESTINATION.imageUrl
    });
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      {/* Background with an overlay */}
      <div 
        className="background-image" 
        style={{ backgroundImage: `url(https://t3.ftcdn.net/jpg/07/80/95/16/360_F_780951672_cJzVeOxybkHkCkFDIOGUAlcq2ADIHVO7.jpg)` }}
      />
      <div className="overlay" />

      {/* Main Content */}
      <main className="content">
        <div className="page-header">
          <p className="eyebrow">Travel Showcase</p>
          <h1>Destination Profile Editor</h1>
        </div>

        <div className="destination-card">
          <div className="card-header">
            <img 
              src={destination.imageUrl} 
              alt={destination.name} 
              className="destination-img" 
            />
          </div>
          
          <div className="card-body">
            <span className="badge">{destination.type}</span>
            <h1 className="destination-title">{destination.name}</h1>
            <p className="destination-location">
              {LocationIcon}
              {destination.country}
            </p>
          </div>
          
          <div className="card-footer">
            <button className="primary-btn" onClick={handleOpenModal}>
              {EditIcon}
              Add Destination
            </button>
          </div>
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add/Update Destination</h2>
              <button 
                className="close-btn" 
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="destination-form">
              <div className="form-group">
                <label htmlFor="name">Destination Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Kyoto" 
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="country">Country or Location</label>
                <input 
                  type="text" 
                  id="country" 
                  name="country" 
                  value={formData.country} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Japan" 
                />
                {errors.country && <span className="error-text">{errors.country}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="type">Travel Type</label>
                <select 
                  id="type" 
                  name="type" 
                  value={formData.type} 
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select a travel type</option>
                  {TRAVEL_TYPES.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.type && <span className="error-text">{errors.type}</span>}
              </div>
              
              <div className="form-actions">
                <button 
                  type="button" 
                  className="secondary-btn" 
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="primary-btn"
                >
                  Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
