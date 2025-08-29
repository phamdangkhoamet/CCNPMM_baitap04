import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState();
  const [newPassword, setNewPassword] = useState();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    axios.post('http://localhost:3001/forgot-password', { email, newPassword })
      .then(result => {
        console.log(result);
        if(result.data === "Password updated successfully!"){
          alert('Password reset successful! You can now login with new password.');
          navigate('/login');
        } else {
          alert(result.data);
        }
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center text-center vh-100"
         style={{backgroundImage : "linear-gradient(#00d5ff,#0095ff,rgba(93,0,255,.555))"}}>
      <div className="bg-white p-3 rounded" style={{width : '40%'}}>
        <h2 className='mb-3 text-primary'>Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label className="form-label"><strong>Email Id</strong></label>
            <input 
              type="email"
              className="form-control"
              placeholder="Enter your registered email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label className="form-label"><strong>New Password</strong></label>
            <input 
              type="password"
              className="form-control"
              placeholder="Enter new password"
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Reset Password</button>
        </form>
        <p className="my-2">Back to <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default ForgotPassword;
