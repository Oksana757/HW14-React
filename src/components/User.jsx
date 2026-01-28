import React from 'react';
import { connect } from 'react-redux';
import './User.css';

const User = ({ user }) => {
  return (
    <div className="user-profile">
      <div className="user-card">
        <div className="user-avatar">
          <span className="avatar-placeholder">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </span>
        </div>
        
        <div className="user-info">
          <h2 className="user-name">{user.name}</h2>
          
          <div className="user-details">
            <div className="detail-item">
              <span className="detail-label">Статус:</span>
              <span className={`status-badge status-${user.status === 'Активен' ? 'active' : 'inactive'}`}>
                {user.status}
              </span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{user.email}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Возраст:</span>
              <span className="detail-value">{user.age} лет</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">О себе:</span>
              <p className="user-bio">{user.bio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  user: state,
});

export default connect(mapStateToProps)(User);