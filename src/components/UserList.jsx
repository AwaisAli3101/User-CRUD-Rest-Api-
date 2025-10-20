// UserList.js
import React from 'react';

const UserList = ({ users, onEditUser, onDeleteUser, loading }) => {
  if (loading) {
    return (
      <div className="user-list">
        <div className="list-header">
          <h2>Users List</h2>
          <p>All registered users</p>
        </div>
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-list">
      <div className="list-header">
        <h2>Users List</h2>
        <p>All registered users ({users.length})</p>
      </div>
      
      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No users found</h3>
          <p>Get started by creating your first user</p>
        </div>
      ) : (
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              
              <div className="user-info">
                <h3>{user.name}</h3>
                <div className="user-details">
                  <div className="detail-item">
                    <span className="detail-icon">📧</span>
                    <span>{user.email}</span>
                  </div>
                  {user.phone && (
                    <div className="detail-item">
                      <span className="detail-icon">📞</span>
                      <span>{user.phone}</span>
                    </div>
                  )}
                  {user.website && (
                    <div className="detail-item">
                      <span className="detail-icon">🌐</span>
                      <span>{user.website}</span>
                    </div>
                  )}
                  {user.company?.name && (
                    <div className="detail-item">
                      <span className="detail-icon">🏢</span>
                      <span>{user.company.name}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="user-actions">
                <button 
                  className="btn-action btn-edit"
                  onClick={() => onEditUser(user)}
                  title="Edit user"
                >
                  <span className="action-icon">✏️</span>
                  Edit
                </button>
                <button 
                  className="btn-action btn-delete"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
                      onDeleteUser(user.id);
                    }
                  }}
                  title="Delete user"
                >
                  <span className="action-icon">🗑️</span>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;