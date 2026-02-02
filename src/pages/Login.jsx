import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { authService } from '../../services/authService';
import { getRoleRoute } from '../utils/roleGuard';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Real API call to backend
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        navigate(getRoleRoute(data.role));
      } else {
        const error = await response.json();
        alert(`Login failed: ${error.message}\n\nTry:\ngs@codeden.com (gs@2026)\nfaculty@codeden.com (faculty@2026)\ncsi@codeden.com (csi@2026)`);
      }
    } catch (error) {
      alert('Unable to connect to server. Please ensure backend is running on port 5000.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>CODE DEN</h1>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required />
          <div style={{ position: 'relative' }}>
            <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={password}
              onChange={e => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>
          <button type="submit" className="primary-btn">Login</button>
        </form>
        <p style={{ marginTop: '15px', textAlign: 'center' }}>Don't have an account? <Link to="/register" style={{ color: '#007bff', textDecoration: 'none' }}>Register</Link></p>
      </div>
    </div>
  );
};

export default Login;
