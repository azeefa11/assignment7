import React, { useState, useRef, useContext } from 'react';
import { UserDispatchContext } from '../context/UserContext';

function UserForm() {
    const dispatch = useContext(UserDispatchContext);
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    
    // useRef to access the input fields (as requested)
    const nameInputRef = useRef(null);
    const ageInputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Accessing values via ref and state (both demonstrated, though state is usually preferred for forms)
        const newName = nameInputRef.current.value;
        const newAge = ageInputRef.current.value; 

        if (newName && newAge) {
            dispatch({
                type: 'ADD_USER',
                payload: { name: newName, age: parseInt(newAge, 10) }
            });

            // Resetting fields
            setName('');
            setAge('');
            nameInputRef.current.value = ''; // Resetting ref value too
            ageInputRef.current.value = '';
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
            <h3>➕ Add New User</h3>
            <div style={{ marginBottom: '10px' }}>
                <label>Name: </label>
                <input
                    type="text"
                    // Controlling component using both state and ref for demonstration
                    onChange={(e) => setName(e.target.value)} 
                    ref={nameInputRef}
                    required
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Age: </label>
                <input
                    type="number"
                    // Controlling component using both state and ref for demonstration
                    onChange={(e) => setAge(e.target.value)}
                    ref={ageInputRef}
                    required
                />
            </div>
            <button type="submit">Add User</button>
        </form>
    );
}

export default UserForm;