import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={{ padding: '10px', backgroundColor: '#333', color: 'white' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex' }}>
                <li style={{ marginRight: '20px' }}><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link></li>
                <li style={{ marginRight: '20px' }}><Link to="/users" style={{ color: 'white', textDecoration: 'none' }}>Users</Link></li>
                <li style={{ marginRight: '20px' }}><Link to="/search-profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;