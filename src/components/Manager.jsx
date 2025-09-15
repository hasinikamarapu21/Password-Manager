import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const storedPasswords = localStorage.getItem("passwords");
    if (storedPasswords) {
      setPasswordArray(JSON.parse(storedPasswords));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const SavePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      let updatedArray;
      if (editId) {
        updatedArray = passwordArray.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        );
        setEditId(null);
        toast('Password updated!', { position: "top-right", autoClose: 3000, theme: "dark" });
      } else {
        const newEntry = { ...form, id: uuidv4() };
        updatedArray = [...passwordArray, newEntry];
        toast('Password saved!', { position: "top-right", autoClose: 3000, theme: "dark" });
      }
      setPasswordArray(updatedArray);
      localStorage.setItem("passwords", JSON.stringify(updatedArray));
      setForm({ site: "", username: "", password: "" });
    } else {
      toast('Fill all fields correctly!', { position: "top-right", autoClose: 3000, theme: "dark" });
    }
  };

  const handleDelete = (id) => {
    const updatedArray = passwordArray.filter((item) => item.id !== id);
    setPasswordArray(updatedArray);
    localStorage.setItem("passwords", JSON.stringify(updatedArray));
    toast('Password deleted!', { position: "top-right", autoClose: 3000, theme: "dark" });
  };

  const handleEdit = (item) => {
    setForm({ site: item.site, username: item.username, password: item.password });
    setEditId(item.id);
  };

  const toggleVisibility = (id) => {
    setVisiblePasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast('Copied to clipboard!', { position: "top-right", autoClose: 2000, theme: "dark" });
  };

  return (
    <>
      <ToastContainer />
      <div className='flex flex-col gap-6 p-8 items-center min-h-[80.5vh] relative'>
        <div className="absolute top-0 z-[-2] h-[90vh] w-screen rotate-180 transform bg-white 
          bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]">
        </div>

        <div className='w-full sm:w-3/4 md:w-1/2'>
          <input
            className='border border-pink-500 w-full rounded-full px-2 py-1 text-pink-700 text-sm sm:text-base'
            onChange={handleChange} value={form.site} placeholder='Enter the URL' type="text" name="site" autoFocus />
        </div>

        <div className='flex flex-col sm:flex-row justify-between gap-4 w-full sm:w-3/4 md:w-1/2'>
          <input
            className='border border-pink-500 px-2 py-1 w-full sm:w-2/3 rounded-full text-pink-700 text-sm sm:text-base'
            onChange={handleChange} value={form.username} placeholder='Username' type="text" name="username" />

          <input
            className='border border-pink-500 px-2 py-1 w-full sm:w-1/3 rounded-full text-pink-700 text-sm sm:text-base'
            onChange={handleChange} value={form.password} placeholder='Password' type="password" name="password" />
        </div>

        <button onClick={SavePassword}
          className='flex items-center justify-center gap-2 bg-pink-500 text-white 
          px-4 py-3 rounded-full font-semibold text-sm sm:text-base hover:cursor-pointer
          w-full sm:w-auto'>
          Save
          <lord-icon
            src="https://cdn.lordicon.com/jgnvfzqg.json"
            trigger="hover"
            style={{ width: "20px", height: "20px" }}
            colors="primary:#fff,secondary:#fff"
          ></lord-icon>
        </button>

        <div className="passwords w-full sm:w-11/12 md:w-3/4">
          <h1 className="text-pink-700 font-bold mb-4 text-lg sm:text-xl">Your Passwords</h1>

          {passwordArray.length > 0 ? (
            <>
              <div className="flex flex-col gap-4 sm:hidden">
                {passwordArray.map((item) => (
                  <div key={item.id} className="border border-pink-400 rounded-xl p-4 bg-pink-50 shadow-md">
                    <p className="text-pink-700 font-semibold">
                      <span className="font-bold">Site:</span> {item.site}
                    </p>
                    <p className="text-pink-700">
                      <span className="font-bold">Username:</span> {item.username}
                    </p>
                    <p className="text-pink-700">
                      <span className="font-bold">Password:</span>{" "}
                      {visiblePasswords[item.id] ? item.password : "••••••••"}
                    </p>
                    <div className="flex justify-between mt-3">
                      <div className="flex gap-2">
                        <button onClick={() => toggleVisibility(item.id)} className="text-xs text-pink-600">
                          {visiblePasswords[item.id] ? "Hide" : "Show"}
                        </button>
                        <button onClick={() => copyToClipboard(item.password)} className="text-xs text-pink-600">
                          Copy
                        </button>
                      </div>
                      <div className="flex gap-3">
                        <button onClick={() => handleEdit(item)} className="hover:cursor-pointer">
                          <lord-icon
                            src="https://cdn.lordicon.com/gwlusjdu.json"
                            trigger="hover"
                            style={{ width: "22px", height: "22px" }}
                            colors="primary:#c2185b,secondary:#c2185b"
                          ></lord-icon>
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="hover:cursor-pointer">
                          <lord-icon
                            src="https://cdn.lordicon.com/skkahier.json"
                            trigger="hover"
                            style={{ width: "22px", height: "22px" }}
                            colors="primary:#c2185b,secondary:#c2185b"
                          ></lord-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden sm:block overflow-x-auto">
                <table className="table-auto w-full border-collapse border border-pink-400 text-sm sm:text-base">
                  <thead>
                    <tr className="bg-pink-200 text-pink-700">
                      <th className="px-2 sm:px-4 py-2 border border-pink-400">Site</th>
                      <th className="px-2 sm:px-4 py-2 border border-pink-400">Username</th>
                      <th className="px-2 sm:px-4 py-2 border border-pink-400">Password</th>
                      <th className="px-2 sm:px-4 py-2 border border-pink-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {passwordArray.map((item) => (
                      <tr key={item.id} className="text-center">
                        <td className="px-2 sm:px-4 py-2 border border-pink-400 text-pink-700">{item.site}</td>
                        <td className="px-2 sm:px-4 py-2 border border-pink-400 text-pink-700">{item.username}</td>
                        <td className="p-2 border border-pink-400 text-pink-700 relative">
                          <div className="flex justify-between items-center">
                            <span className="inline-block max-w-[100px] sm:max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap relative group">
                              {visiblePasswords[item.id] ? item.password : "••••••••"}
                              <span className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-pink-100 text-pink-800 text-xs sm:text-sm px-2 py-1 rounded shadow-lg z-10 whitespace-nowrap">
                                {item.password}
                              </span>
                            </span>
                            <div className="flex gap-2 ml-2 flex-shrink-0">
                              <button onClick={() => toggleVisibility(item.id)} className="text-xs sm:text-sm text-pink-600">
                                {visiblePasswords[item.id] ? "Hide" : "Show"}
                              </button>
                              <button onClick={() => copyToClipboard(item.password)} className="text-xs sm:text-sm text-pink-600">
                                Copy
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="px-2 sm:px-4 py-2 border border-pink-400">
                          <div className="flex justify-center gap-3">
                            <button onClick={() => handleEdit(item)} className="hover:cursor-pointer">
                              <lord-icon
                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                trigger="hover"
                                style={{ width: "22px", height: "22px" }}
                                colors="primary:#c2185b,secondary:#c2185b"
                              ></lord-icon>
                            </button>
                            <button onClick={() => handleDelete(item.id)} className="hover:cursor-pointer">
                              <lord-icon
                                src="https://cdn.lordicon.com/skkahier.json"
                                trigger="hover"
                                style={{ width: "22px", height: "22px" }}
                                colors="primary:#c2185b,secondary:#c2185b"
                              ></lord-icon>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-pink-500">No passwords saved yet.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
