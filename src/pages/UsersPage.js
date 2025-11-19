import React, { useContext } from 'react';
import UserForm from '../components/UserForm';
import UserList from '../components/UserList';
import { UserCountContext } from '../context/UserContext';

function UsersPage() {
    const totalUsers = useContext(UserCountContext);

    return (
        <div>
            <h1>Users Management</h1>
            <p>Total number of users (Calculated with **useMemo**): **{totalUsers}**</p>
            <hr />
            <UserForm />
            <hr />
            <UserList />
        </div>
    );
}

export default UsersPage;