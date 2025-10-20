// App.js
import React, { useState, useEffect } from 'react';
import './App.css';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Show notification
  const showNotification = (message, type = 'info') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Fetch users from API
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
      showNotification('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Create user
  const createUser = async (userData) => {
    try {
      // Since JSONPlaceholder doesn't persist data, we'll simulate creation
      const newUser = {
        ...userData,
        id: Date.now(), // Generate unique ID
        address: { city: '' } // Add required address field
      };
      
      setUsers(prevUsers => [...prevUsers, newUser]);
      showNotification('User created successfully!', 'success');
    } catch (error) {
      console.error('Error creating user:', error);
      showNotification('Failed to create user', 'error');
    }
  };

  // Update user
  const updateUser = async (userData) => {
    try {
      // Since JSONPlaceholder doesn't persist data, we'll simulate update
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === userData.id ? { ...userData, address: user.address || { city: '' } } : user
        )
      );
      setEditingUser(null);
      showNotification('User updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating user:', error);
      showNotification('Failed to update user', 'error');
    }
  };

  // Delete user
  const deleteUser = async (userId) => {
    try {
      // Since JSONPlaceholder doesn't persist data, we'll simulate deletion
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
      showNotification('User deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting user:', error);
      showNotification('Failed to delete user', 'error');
    }
  };

  return (
    <div className="app">
      {notification.show && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
      
      <header className="app-header">
        <div className="header-content">
          <h1>User Management Dashboard</h1>
          <p>Manage your users efficiently</p>
        </div>
      </header>
      
      <main className="app-main">
        <div className="container">
          <div className="content-wrapper">
            <UserForm 
              onCreateUser={createUser}
              onUpdateUser={updateUser}
              editingUser={editingUser}
              setEditingUser={setEditingUser}
            />
            
            <UserList 
              users={users}
              onEditUser={setEditingUser}
              onDeleteUser={deleteUser}
              loading={loading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;