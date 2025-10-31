import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.username}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Hello, {user?.name}!</h2>
          <p>You have successfully logged into your account.</p>
          <p>Email: {user?.email}</p>
        </div>

        <div className="dashboard-cards">
          <div className="card">
            <h3>Profile Information</h3>
            <p>Manage your account settings and preferences</p>
          </div>
          
          <div className="card">
            <h3>Recent Activity</h3>
            <p>Check your latest actions and notifications</p>
          </div>
          
          <div className="card">
            <h3>Settings</h3>
            <p>Customize your experience and preferences</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;