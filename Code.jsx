import React from 'react'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';

const Manager = () => {

  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
    console.log(form);
  }

  const SavePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
      localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
      console.log([...passwordArray, form])
      setform({ site: "", username: "", password: "" })
      toast('Password saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    else {
      toast('Error: Password not saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />
      <ToastContainer />
      <div className='flex flex-col gap-6 p-8 items-center min-h-[80.5vh] relative'>
        <div className="absolute top-0 z-[-2] h-[90vh] w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
        <div className='w-1/2'>
          <input className='border border-pink-500 w-full rounded-full px-2 text-pink-700'
            onChange={handleChange} value={form.site} placeholder='Enter the URL' type="text" name="site" id="site" />
        </div>
        <div className='flex justify-between gap-4 '>
          <div>
            <input className='border border-pink-500 px-2 w-96 rounded-full  text-pink-700'
              onChange={handleChange} value={form.username} placeholder='Username' type="text" name="username" id="username" />
          </div>
          <div>
            <input className='border border-pink-500 px-2 w-60  rounded-full  text-pink-700'
              onChange={handleChange} value={form.password} placeholder='Password' type="password" name="password" id="password" />
          </div>
        </div>
        <button onClick={SavePassword} className='flex items-center gap-2 bg-pink-500 text-pink-700 px-4 py-1 rounded-full font-semibold hover:cursor-pointer'>
          save<lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json"
            trigger="hover"
            style={{ width: "20px", height: "20px" }}
            colors="primary:#c2185b,secondary:#c2185b"
          ></lord-icon>
        </button>
        {/* Passwords Table */}
        <div className="passwords w-1/2">
          <h1 className='text-pink-700 font-bold text-lg mb-3'>Your Passwords</h1>

          {passwordArray.length > 0 ? (
            <table className="w-full border border-pink-500 text-pink-700">
              <thead>
                <tr className="bg-pink-200 text-left">
                  <th className="p-2 border border-pink-500">Site</th>
                  <th className="p-2 border border-pink-500">Username</th>
                  <th className="p-2 border border-pink-500">Password</th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.map((item) => (
                  <tr key={item.id} className="hover:bg-pink-50">
                    <td className="p-2 border border-pink-500">{item.site}</td>
                    <td className="p-2 border border-pink-500">{item.username}</td>
                    <td className="p-2 border border-pink-500">{item.password}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No passwords saved yet.</p>
          )}
        </div>
      </div>
    </>

  )
}


export default Manager
