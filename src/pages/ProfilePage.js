import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

function ProfilePage() {
    // Read the 'id' from the URL
    const { id } = useParams(); 
    const navigate = useNavigate();
    const users = useContext(UserContext);

    // Convert id from string (URL parameter) to number
    const userId = parseInt(id, 10);

    // Find the user
    const user = users.find(u => u.id === userId);

    if (!user) {
        return (
            <div style={{ border: '2px solid red', padding: '20px', backgroundColor: '#f8d7da', color: '#721c24' }}>
                <h2>❌ User Not Found</h2>
                <p>No user was found with ID: **{id}**</p>
                <button onClick={() => navigate('/users')} style={{ marginTop: '15px', padding: '8px 15px' }}>
                    ⬅️ Go Back to Users
                </button>
            </div>
        );
    }

    return (
        <div>
            <h1>👤 User Profile: **{user.name}**</h1>
            <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Age:</strong> {user.age}</p>
            </div>
            <button onClick={() => navigate('/users')} style={{ marginTop: '15px', padding: '8px 15px' }}>
                ⬅️ Go Back to Users
            </button>
        </div>
    );
}

export default ProfilePage;