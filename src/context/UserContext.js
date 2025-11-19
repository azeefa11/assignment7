import React, { createContext, useReducer, useMemo } from 'react';

// --- Initial State and Reducer ---
const initialUsers = [
    { id: 101, name: 'Alice Smith', age: 28 },
    { id: 102, name: 'Bob Johnson', age: 34 },
];

// Reducer function to handle state transitions (Add/Remove)
const userReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_USER':
            const newUser = {
                id: Date.now(), // Simple unique ID generation
                name: action.payload.name,
                age: action.payload.age,
            };
            return [...state, newUser];
        case 'REMOVE_USER':
            return state.filter(user => user.id !== action.payload.id);
        default:
            return state;
    }
};

// --- Contexts ---
export const UserContext = createContext();
export const UserDispatchContext = createContext();
export const UserCountContext = createContext(); // For the useMemo calculation

// --- Provider Component ---
export function UserProvider({ children }) {
    const [users, dispatch] = useReducer(userReducer, initialUsers);

    // Calculate total number of users using useMemo
    const totalUsers = useMemo(() => {
        console.log('Calculating total users...');
        return users.length;
    }, [users]); // Only recalculate when the 'users' array changes

    return (
        <UserContext.Provider value={users}>
            <UserDispatchContext.Provider value={dispatch}>
                <UserCountContext.Provider value={totalUsers}>
                    {children}
                </UserCountContext.Provider>
            </UserDispatchContext.Provider>
        </UserContext.Provider>
    );
}