import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { X } from "lucide-react";

function Login() {
  const [mobile,setMobile] = useState('');
  const isValid = mobile.length === 10;
  // const [email,setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e)=>{
    e.preventDefault();
    navigate('/')
  }
  return (
    // <form className='max-w-md mx-auto mt-10 p-6 border rounded' onSubmit={handleLogin}>
    //   <h2 className="text-2xl mb-4">Login</h2>
    //   <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} className='w-full p-2 mb-3 border rounded'/>
    //   <input type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)} className='w-full p-2 mb-3 border rounded' />
    //   <button type='submit' className='bg-green-600 text-white p-2 w-full rounded'>Login</button>
    // </form>
    <form className='max-w-md mx-auto mt-10 p-6  rounded' onSubmit={handleLogin}>
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="relative w-[420px] rounded-3xl bg-white shadow-2xl px-8 pt-10 pb-8">
        {/* Close icon */}
        <button className="absolute top-6 left-6 text-[#0c5273] hover:opacity-70">
          <X size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2 mt-10">
          Almost there!
        </h1>
        <p className="text-gray-600 mb-10">
          Simply sign in to place your order
        </p>
        <label className="block text-sm text-gray-700 mb-2">
          Mobile Number
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2 mb-50">
          <span className='text-gray-700 mr-2'>+91-</span>
          <input type="tel" value={mobile} placeholder='' className='w-full outline-none text-gray-900'
          onChange={(e) =>{
            const value = e.target.value.replace(/\D/g, "");
            if(value.length<=10) setMobile(value)
          }} />
         {mobile.length > 0 && (<button type='button' onClick={()=>setMobile("")} className='ml-2 text-gray-400 hover:text-gray-600' >
            <X size={18}/>
          </button>)}
        </div>
        <div className=' border-t border-gray-200 mb-6'/>
        <p className="text-sm text-gray-600 mb-6">
            By signing in, you agree to our{' '}
            <span className="text-[#0c5273] cursor-pointer">Terms and Conditions of Use</span>{' '}
            and{' '}
            <span className="text-[#0c5273] cursor-pointer">Privacy Policy</span>.
            </p>


            <button
            // disabled = {!isValid}
            className={`w-full rounded-full ${isValid ? "bg-[#0c5273] text-white hover:bg-[#09435f]"
      : "bg-[#6f9aae] text-white "}  py-2 text-lg font-semibold `}
            onClick={()=>{
              if(isValid){
                handleLogin
              }
            }}>
            Sign In
            </button>
    </div>
    </div>
    </form>
  )
}

export default Login