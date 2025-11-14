
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface FormData {
  name: string;
  
  email: string;
  password: string;
  
}

const Register: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  
  });

  const navigate = useNavigate(); //  Hook for redirect

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log('Registration data:', formData);

    
    if (formData.name && formData.email && formData.password) {
      alert('Registration successful!');
      navigate('/dashboard'); 
    } else {
      alert('Please fill in all fields');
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
        backgroundColor: '#2f3336ff',
        margin: 0,
      }}
    >
      <div
        style={{
          backgroundColor: 'lightgray',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '320px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>Register</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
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
            Register
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#1e3a8a', textDecoration: 'none' }}>
            Login here
          </Link>
        </p>

        <p style={{ marginTop: '0.5rem' }}>
          <Link to="/" style={{ color: '#1e3a8a', textDecoration: 'none' }}>
             Go Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
