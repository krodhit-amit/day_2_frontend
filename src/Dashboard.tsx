import React from 'react';
import UserProfile from './UserProfile';

const Dashboard: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      {/* Rendering UserProfile with different props */}
      <UserProfile username="Alice" age={25} isAdmin={true} />
      <UserProfile username="Bob" age={30} isAdmin={false} />
      {/* isAdmin will use default value (false) here */}
      <UserProfile username="Charlie" age={22} />
    </div>
  );
};

export default Dashboard;
