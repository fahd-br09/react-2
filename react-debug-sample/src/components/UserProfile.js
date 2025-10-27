import React, { useState, useEffect } from 'react';

const UserProfile = ({ user, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: 0
  });

  // Issue 3: Not properly syncing with prop changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        age: user.age
      });
    }
  }, []); // Missing user dependency - this is a bug!

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) || 0 : value
    }));
  };

  const handleSave = () => {
    // Issue 4: Not validating data before saving
    const updatedUser = { ...user, ...formData };
    onUpdate(updatedUser);
    setEditMode(false);
  };

  const handleCancel = () => {
    // Issue 5: Not resetting form data on cancel
    setEditMode(false);
  };

  if (!user) {
    return <div>No user selected</div>;
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
      <h3>User Profile</h3>
      
      {!editMode ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '10px' }}>
            <label>Name: </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Email: </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Age: </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
            />
          </div>
          <button onClick={handleSave} style={{ marginRight: '10px' }}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;