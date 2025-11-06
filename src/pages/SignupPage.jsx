import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.png';


export default function SignupPage() {
const navigate = useNavigate();
const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' });


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


const handleSubmit = (e) => {
e.preventDefault();
navigate('/signin');
};


return (
<div className="text-center p-3">
<img src={logo} alt="Stackguard" height="48" className="mb-3" />
<h5 className="fw-bold mb-1">Stackguard</h5>


<h4 className="fw-bold mt-4">Welcome to Stackguard</h4>
<p className="text-muted mb-4">Secure your codebase with advanced secret scanning security best practices</p>


<form onSubmit={handleSubmit}>
<div className="row g-2 mb-3">
<div className="col">
<input name="firstName" value={form.firstName} onChange={handleChange} className="form-control form-control-lg bg-light border-1" placeholder="First name" required />
</div>
<div className="col">
<input name="lastName" value={form.lastName} onChange={handleChange} className="form-control form-control-lg bg-light border-1" placeholder="Last name" required />
</div>
</div>
<input name="email" value={form.email} onChange={handleChange} className="form-control form-control-lg bg-light border-1 mb-3" placeholder="Enter email ID" required />
<input name="password" value={form.password} onChange={handleChange} type="password" className="form-control form-control-lg bg-light border-1 mb-3" placeholder="Enter password" required />
<input name="confirm" value={form.confirm} onChange={handleChange} type="password" className="form-control form-control-lg bg-light border-1 mb-4" placeholder="Confirm password" required />


<button className="btn btn-lg w-100 text-white fw-semibold" style={{ backgroundColor: '#4B0082' }}>Create account</button>
</form>


<p className="text-muted small mt-3">
By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
</p>


<p className="mt-2 small">Already have an account? <Link to="/signin">Sign in</Link></p>
</div>
);
}