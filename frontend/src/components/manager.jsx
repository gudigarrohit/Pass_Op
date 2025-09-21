import React, { useEffect } from 'react'
import { useRef, useState } from 'react';
import { LuCopy } from "react-icons/lu";
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const manager = () => {
  const ref = useRef()
  const passwordref = useRef()
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json();
    console.log(passwords)
    setPasswordArray(passwords);
  }

  useEffect(() => {
    getPasswords()
  }, []);

  const savePassword = async () => {
    if (form.site.trim().length > 1 && form.username.trim().length > 1 && form.password.trim().length > 1) {
      let newPassword;
      if (form.id) {
        await fetch("http://localhost:3000/", {
          method: "DELETE",
          headers: { "Content-type": "application/json" },
          body: JSON.stringify({ id: form.id }),
        });

        newPassword = { ...form };  // keep same id so it replaces
      } else {
        newPassword = { ...form, id: uuidv4() };
      }
      setPasswordArray([...passwordArray, newPassword]);
      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newPassword),
      });
      setform({ site: "", username: "", password: "" });
      toast.success("Password saved successfully!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

    } else {
      toast.error("Fill the blanks", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };


  const Delete = async (id) => {
    let c = confirm("Do you really want to delete password?")
    if (c) {
      setPasswordArray(passwordArray.filter(item => item.id !== id))
      let res = await fetch("http://localhost:3000/", {
        method: "DELETE", headers: { "Content-type": "application/json" },
        body: JSON.stringify({ id })
      })
      toast.success('Password deleted successfully!', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark"
      });
    }
  };

  const Edit = (id) => {
    setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
    setPasswordArray(passwordArray.filter(item => item.id !== id))
  };

  const showPassword = () => {
    if (ref.current.src.includes("icons/eyeslash.png")) {
      ref.current.src = "icons/eye.svg"
      passwordref.current.type = "text"
    }
    else {
      ref.current.src = "icons/eyeslash.png"
      passwordref.current.type = "password"
    }
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  const copyText = (text) => {
    toast.success('Copied to clipborad!', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light"
    });
    navigator.clipboard.writeText(text)
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"

      />
      <div className=" absolute inset-0 -z-10 h-full w-full bg-gradient-to-tr from-white via-green-50 to-white 
    bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] 
    bg-[size:18px_28px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[320px] w-[320px] rounded-full bg-green-300 opacity-30 blur-[120px]"></div>
      </div>

      <div className=" mx-auto w-[96vw] md:w-[98vw]  lg:w-2/3 xl:w-2/3  mt-18 ">

        <h1 className="text-4xl font-extrabold text-center tracking-wide">
          <span className="text-green-700 ">&lt;</span>
          <span className="text-gray-900 ">Pass</span>
          <span className="text-green-700">OP/&gt;</span>
        </h1>

        <p className="text-green-600 text-sm md:text-lg text-center mt-1 font-medium">
          Your own Password Manager
        </p>

        <div className="text-black font-semibold flex flex-col p-1 gap-4">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter the URL"
            className="rounded-full px-6 py-2 bg-slate-50 border-2 border-green-400 focus:ring-2 focus:ring-green-500 outline-none text-[1.2rem] shadow-sm"
            type="text"
            name="site"
            id="" />

          <div className="flex flex-col md:flex-row gap-4">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full px-5 py-2 bg-slate-50 w-full border-2 border-green-400 focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
              type="text"
              name="username" />

            <div className="relative flex items-center w-fit md:w-full m-auto">
              <input
                ref={passwordref}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter the password"
                className="rounded-full px-8 md:px-4 py-2 bg-slate-50 m-auto w-full border-2 border-green-400 focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
                type="password"
                name="password" />
              <span
                className="absolute right-3 cursor-pointer bg-white p-1 rounded-full hover:bg-green-100 border border-green-400 shadow-sm transition"
                onClick={showPassword}>
                <img width={20} ref={ref} src="icons/eyeslash.png" alt="eye" />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="mt-1 flex items-center justify-center gap-2 text-lg bg-green-500 text-white rounded-full hover:bg-green-600 w-fit px-6 py-2 shadow-md font-semibold m-auto transition transform hover:scale-105 cursor-pointer">
            <lord-icon
              src="https://cdn.lordicon.com/mlsphghd.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#ffffff"
              className="w-6 h-6" />
            SAVE
          </button>
        </div>

        <div className="passwords ">
          <h2 className="font-bold text-2xl mb-3 text-green-700">Your Passwords</h2>

          {passwordArray.length === 0 && (
            <div className="text-center font-medium text-lg mt-2 text-gray-700 cursor-pointer " >
              No Password to Show
            </div>
          )}

          {passwordArray.length > 0 && (
            <div className=" overflow-x-auto rounded-lg shadow-md border border-green-200 mb-23">
              <div className="overflow-x-auto rounded-lg shadow-md border border-green-200">
                <table className="table-auto w-full md:text-[.9rem] text-[.7rem] divide-y divide-green-200">
                  <thead className="bg-green-600 text-white">
                    <tr className="divide-x divide-green-200">
                      <th className="py-2.5 px-1 w-[25vw]  font-bold text-center">Site</th>
                      <th className="py-2.5 px-1 w-[27vw] font-bold text-center">Username</th>
                      <th className="py-2.5 px-1 w-[22vw] font-bold text-center">Password</th>
                      <th className="py-2.5 px-1 w-[6vw] font-bold text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody className="bg-green-50 divide-y divide-green-200 ">
                    {passwordArray.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-green-100 transition-colors divide-x divide-green-200 font-semibold  "
                      >

                        <td className="py-2 pr-7.5 pl-1  relative text-center break-all">
                          <a
                            href={item.site}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-700 hover:text-black  transition-all duration-300 cursor-pointer hover:font-bold">
                            {item.site}
                          </a>
                          <LuCopy
                            onClick={() => copyText(item.site)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 size-3 md:size-5 cursor-pointer text-green-600 hover:text-green-800 transform transition-transform duration-200 hover:scale-110" />
                        </td>


                        <td className="py-2  pr-7.5 relative text-center break-all ">
                          <span className="text-green-700 hover:text-black  transition-all duration-300 cursor-pointer hover:font-bold">{item.username}</span>
                          <LuCopy
                            onClick={() => copyText(item.username)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 size-3 md:size-5 cursor-pointer text-green-600 hover:text-green-800 transform transition-transform duration-200 hover:scale-110" />
                        </td>


                        <td className="py-2 pr-6 relative text-center break-all ">
                          <span className="text-green-700 hover:text-black  transition-all duration-300 cursor-pointer hover:font-bold">{"*".repeat(item.password.length)}</span>
                          <LuCopy
                            onClick={() => copyText(item.password)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 size-3 md:size-5 cursor-pointer text-green-600 hover:text-green-800 transform transition-transform duration-200 hover:scale-110" />
                        </td>
                        <td className="py-1.5 px-0.5 text-center">
                          <div className="flex justify-center items-center gap-4">
                            <CiEdit
                              onClick={() => Edit(item.id)}
                              className="size-4 md:size-5.5 text-green-600 hover:text-green-800 cursor-pointer transform transition-transform duration-200 hover:scale-125"
                            />
                            <MdDelete
                              onClick={() => Delete(item.id)}
                              className="size-4 md:size-5.5 text-green-600 hover:text-green-800 cursor-pointer transform transition-transform duration-200 hover:scale-118"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}
        </div>
      </div>

    </>
  )
}

export default manager