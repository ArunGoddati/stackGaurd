import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';


export default function VerifyPage() {
const navigate = useNavigate();
const [key, setKey] = useState('');


const handleSubmit = (e) => {
e.preventDefault();
navigate('/welcome');
};


return (
<div className="text-center p-3">
<img src={logo} alt="Stackguard" height="48" className="mb-3" />
<h5 className="fw-bold mb-1">Stackguard</h5>


<h4 className="fw-bold mt-4">Verify your public key</h4>
<p className="text-muted mb-4">To get started provide your public key for verification</p>


<form onSubmit={handleSubmit}>
<input
className="form-control form-control-lg bg-light border-1 mb-4"
placeholder="Enter your public key"
value={key}
onChange={(e) => setKey(e.target.value)}
required
/>


<button className="btn btn-lg w-100 text-white fw-semibold" style={{ backgroundColor: '#4B0082' }}>Verify</button>
</form>


<p className="mt-3 small">Don’t have a public key? Contact your administrator</p>
</div>
);
}