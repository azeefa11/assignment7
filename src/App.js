import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import UsersPage from './pages/UsersPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import { UserProvider } from './context/UserContext';

function App() {
    return (
        <Router>
            <UserProvider>
                <Navbar />
                <div style={{ padding: '20px' }}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/home" element={<HomePage />} />
                        <Route path="/users" element={<UsersPage />} />
                        {/* Route for viewing a specific user profile by ID */}
                        <Route path="/profile/:id" element={<ProfilePage />} /> 
                        {/* Route for the search input page linked from the navbar */}
                        <Route path="/search-profile" element={<SearchPage />} />
                    </Routes>
                </div>
            </UserProvider>
        </Router>
    );
}

export default App;