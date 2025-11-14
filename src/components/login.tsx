
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); 

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  
    if (email && password) {
      console.log('Login credentials:', { email, password });

     
      navigate('/dashboard');
    } else {
      alert('Please enter your email and password');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100vw',
        backgroundColor: 'brown', 
        margin: 0,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '320px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>Login</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />

          <button
            type="submit"
            style={{
              backgroundColor: '#1e3a8a',
              color: 'white',
              padding: '0.6rem',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = '#3b82f6')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#1e3a8a')
            }
          >
            Login
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Don’t have an account?{' '}
          <Link to="/register" style={{ color: '#1e3a8a', textDecoration: 'none' }}>
            Register here
          </Link>
        </p>

        <p style={{ marginTop: '0.5rem' }}>
          <Link to="/" style={{ color: '#35487eff', textDecoration: 'none' }}>
            Go Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
