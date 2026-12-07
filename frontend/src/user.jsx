
function UserDashboard({ onLogout }) {
    return (
      <div className="user-dashboard">
        <h1>Welcome to HireSphere</h1>
        <h2>Job Seeker Dashboard</h2>
  
        <p>You are successfully logged in.</p>
  
        <button onClick={onLogout}>
          Logout
        </button>
      </div>
    );
  }
  
  export default UserDashboard;
  