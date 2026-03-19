import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ text: '', color: 'red' });
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setMessage({ text: '', color: 'red' });

    if (!email || !password) {
      setMessage({ text: 'Please fill in all fields.', color: 'red' });
      return;
    }

    try {
      const data = await signIn(email, password);
      setMessage({ text: 'Login successful! Redirecting...', color: 'green' });

      // Small delay before redirect so user sees success message
      setTimeout(() => {
        // The AuthContext will update profile, so let ProtectedRoute handle admin check
        // But for immediate redirect after login:
        navigate('/');
      }, 500);
    } catch (error) {
      setMessage({ text: error.message, color: 'red' });
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      setMessage({ text: error.message, color: 'red' });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Login</h2>
        <input
          type="email"
          id="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyPress}
          required
        />
        <input
          type="password"
          id="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyPress}
          required
        />
        <button id="login-button" onClick={handleLogin}>Login</button>
        <p style={{ textAlign: 'center', margin: '15px 0' }}>Or</p>
        <button
          id="google-login-button"
          style={{ backgroundColor: '#4285F4', marginBottom: 0 }}
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>
        {message.text && (
          <p id="auth-message" style={{ color: message.color }}>{message.text}</p>
        )}
        <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}
