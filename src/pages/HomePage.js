import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Welcome to the User Management App!</h1>
            <p>This application demonstrates state management using React Context, Reducer, and various hooks.</p>
            <button 
                onClick={() => navigate('/users')}
                style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}
            >
                Go to Users Page
            </button>
        </div>
    );
}

export default HomePage;