import "./App.css";

function Welcome({ onAdminLogin, onUserLogin, onRegister }) {
  return (
    <div className="welcome-page">
      <nav className="welcome-navbar">
        <h2>HireSphere<span>.</span></h2>
      </nav>

      <div className="welcome-content">
        <p className="welcome-tag">YOUR NEXT OPPORTUNITY STARTS HERE</p>

        <h1>
          Find Your Place.
          <br />
          <span>Build Your Future.</span>
        </h1>
        <p className="welcome-description">
          Welcome to HireSphere. Connect with opportunities
          and take the next step in your career.
        </p>
        <div className="login-options">
          <div className="login-card">
            <div className="welcome-icon">♙</div>
            <h2>Admin</h2>
            <p>Manage jobs, applications and platform activities.</p>
            <button onClick={onAdminLogin}>
              Admin Login
            </button>
          </div>

          <div className="login-card">
            <div className="welcome-icon">♧</div>
            <h2>Job Seeker</h2>
            <p>Explore opportunities and apply for your dream job.</p>
            <button onClick={onUserLogin}>
              User Login
            </button>
          </div>
        </div>

        <p className="signup-text">
          New to HireSphere?
          <button onClick={onRegister}>Create an Account</button>
        </p>
      </div>
    </div>
  );
}
export default Welcome;
