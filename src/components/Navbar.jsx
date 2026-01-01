import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{padding: '1rem', borderBottom: '1px solid #eee'}}>
      <Link to="/" style={{marginRight:12}}>Home</Link>
      <Link to="/products" style={{marginRight:12}}>Products</Link>
      <Link to="/dashboard" style={{marginRight:12}}>Dashboard</Link>
    </nav>
  );
}
