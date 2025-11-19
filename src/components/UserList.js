import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext, UserDispatchContext } from '../context/UserContext';

function UserList() {
    const users = useContext(UserContext);
    const dispatch = useContext(UserDispatchContext);
    const navigate = useNavigate();

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_USER', payload: { id } });
    };

    const handleViewProfile = (id) => {
        navigate(`/profile/${id}`);
    };

    return (
        <div>
            <h2>👥 User List</h2>
            {users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th style={tableHeaderStyle}>ID</th>
                            <th style={tableHeaderStyle}>Name</th>
                            <th style={tableHeaderStyle}>Age</th>
                            <th style={tableHeaderStyle}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={tableCellStyle}>{user.id}</td>
                                <td style={tableCellStyle}>{user.name}</td>
                                <td style={tableCellStyle}>{user.age}</td>
                                <td style={tableCellStyle}>
                                    <button onClick={() => handleViewProfile(user.id)} style={{ marginRight: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
                                        View Profile
                                    </button>
                                    <button onClick={() => handleRemove(user.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

const tableHeaderStyle = { padding: '10px', border: '1px solid #ddd' };
const tableCellStyle = { padding: '10px', border: '1px solid #ddd' };

export default UserList;