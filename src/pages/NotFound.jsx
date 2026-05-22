import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container page-enter" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center'
    }}>
      <h1 className="font-display text-accent" style={{ fontSize: '120px', lineHeight: 1, marginBottom: '24px' }}>404</h1>
      <h2 className="font-display" style={{ fontSize: '32px', marginBottom: '16px' }}>Style Not Found</h2>
      <p className="font-ui text-muted" style={{ maxWidth: '400px', marginBottom: '32px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" className="btn-primary">Return to Home</Link>
    </div>
  );
};

export default NotFound;
