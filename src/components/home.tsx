

import { Link } from 'react-router-dom';


function Home() {
  return (
    <div style={{
      backgroundColor: 'pale blue',
      padding: '2rem',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      
    }}>
      <h1 >Welcome to the Employee Leave Management System</h1>
      <p>Simplify your leave request with ease.</p>

      <p style={{ marginTop: '2rem', fontStyle: 'italic', color: '#555' }}>
        To proceed log in or Sign up 
      </p>

      <div style={{
        marginTop: '2rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem'
      }}>
        
        <Link
          to="/login"
          style={{
            textDecoration: 'none',
            color: 'brown',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.1rem'
          }}
        >
          To login
        </Link>

        {/* Register link */}
        <Link
          to="/register"
          style={{
            textDecoration: 'none',
            color: 'orange',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.1rem'
          }}
        >
          To register
        </Link>
      </div>
    </div>
  );
}

export default Home;
