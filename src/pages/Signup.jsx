import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ text: '', color: 'red' });
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async () => {
    setMessage({ text: '', color: 'red' });

    if (!username || !email || !password) {
      setMessage({ text: 'Please fill in all fields.', color: 'red' });
      return;
    }

    try {
      await signUp(email, password, username);
      setMessage({
        text: 'Signup successful! Please check your email to confirm your account.',
        color: 'green',
      });
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error) {
      setMessage({ text: error.message || 'An unexpected error occurred during signup.', color: 'red' });
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      setMessage({ text: error.message, color: 'red' });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSignup();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Sign Up</h2>
        <input
          type="text"
          id="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyPress}
          required
        />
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
        <button id="signup-button" onClick={handleSignup}>Sign Up</button>
        <p style={{ textAlign: 'center', margin: '15px 0' }}>Or</p>
        <button
          id="google-signup-button"
          style={{ backgroundColor: '#4285F4', marginBottom: 0 }}
          onClick={handleGoogleSignup}
        >
          Continue with Google
        </button>
        {message.text && (
          <p id="auth-message" style={{ color: message.color }}>{message.text}</p>
        )}
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}
