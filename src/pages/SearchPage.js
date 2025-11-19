import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

function SearchPage() {
    const [searchId, setSearchId] = useState('');
    const [message, setMessage] = useState('');
    const users = useContext(UserContext);
    const navigate = useNavigate();

    const handleSearch = () => {
        const userId = parseInt(searchId, 10);
        const user = users.find(u => u.id === userId);

        if (user) {
            // Found user, navigate to their profile page
            navigate(`/profile/${userId}`);
        } else {
            // User not found
            setMessage(`❌ User with ID **${searchId}** not found.`);
        }
    };

    return (
        <div>
            <h1>🔍 Search User Profile</h1>
            <p>Enter a User ID to view their profile:</p>
            <input
                type="number"
                value={searchId}
                onChange={(e) => {
                    setSearchId(e.target.value);
                    setMessage(''); // Clear previous message on new input
                }}
                placeholder="e.g., 101"
                style={{ padding: '8px', marginRight: '10px' }}
            />
            <button onClick={handleSearch} style={{ padding: '8px 15px' }}>
                Search
            </button>

            {message && (
                <p style={{ color: 'red', marginTop: '15px', fontWeight: 'bold' }}>{message}</p>
            )}
            
            <p style={{ marginTop: '20px', color: '#666' }}>Try searching for default IDs: **101** or **102**</p>
        </div>
    );
}

export default SearchPage;