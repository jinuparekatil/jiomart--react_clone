import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Signup() {
   const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e)=>{
    e.preventDefault();
    navigate('/profile')
  }
   return (
    <form className='max-w-md mx-auto mt-10 p-6 border rounded' onSubmit={handleLogin}>
      <h2 className="text-2xl mb-4">Login</h2>
      <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} className='w-full p-2 mb-3 border rounded'/>
      <input type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)} className='w-full p-2 mb-3 border rounded' />
      <button type='submit' className='bg-green-600 text-white p-2 w-full rounded'>Login</button>
    </form>
  )
}

export default Signup