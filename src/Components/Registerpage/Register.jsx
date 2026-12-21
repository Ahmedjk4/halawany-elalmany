import { useState } from 'react';
import "./style.css"
import axios from 'axios';
import { useTranslation } from "react-i18next";
export default function Register() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  // const [age, setAge] = useState(6);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    // Perform your form submission logic here
    // You can use the 'username' and 'password' state variables to access the form data

    // Example: Log the form data
    console.log('Username:', email);
    console.log('Password:', password);
    axios.post("/api/login", {
        email: email,
        password: password
      })
      .then((response) => {
        console.log(response);
        alert("Logged in succesfully")
      });
  };

  return (
    <>
      <div>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Halawany Elalmany</title>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css"
          integrity="sha512-xh6O/CkQoPOWDdYTDqeRdPCVd1SpvCA9XXcUnZS2FmJNp1coAFzvtCN9BmamE+4aHK8yyUHUSCcJHgXloTyT2A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <div className="flex justify-center items-center h-screen germanBg">
          <div className="w-96 p-6 shadow-lg bg-white rounded-md">
            <h1 className="text-3xl block text-center font-semibold">
              <i className="fa-solid fa-user" /> {t("register")}
            </h1>
            <hr className="mt-3" />
            <form onSubmit={handleSubmit}>            
              <div className="mt-3">
                <label htmlFor="email" className="block text-base mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600 input input-bordered"
                  placeholder="Enter Email..."
                />
              </div>
              <div className="mt-3">
                <label htmlFor="name" className="block text-base mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="email"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600 input input-bordered"
                  placeholder="Enter Full Name..."
                />
              </div>
              <div className="mt-3">
                <label htmlFor="password" className="block text-base mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600 input input-bordered"
                  placeholder="Enter Password..."
                />
              </div>
                <div className="mt-3">
                <label htmlFor="password" className="block text-base mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-600 input input-bordered"
                  placeholder="Repeat The Password..."
                />
              </div>
              <div className="mt-3 flex justify-between items-center">
                {/* <div>
                  <input type="checkbox" className='checkbox checkbox-primary'/>
                  <label style={{display: 'inline', position: "relative", top: "-6px", left: "4px"}}>Remember Me</label>
                </div> */}
                <div>
                  <a href="/login" className="text-indigo-800 font-semibold" style={{top: "-6px", left: "4px", position: "relative"}}>
                    Aleardy Logged In?
                  </a>
                </div>
              </div>
              <div className="mt-5">
                <button
                  type="submit"
                  className="border-2 border-indigo-700 bg-indigo-700 text-white py-1 w-full rounded-md hover:bg-indigo-800 hover:text-indigo-700 font-semibold"
                >
                  <i className="fa-solid fa-right-to-bracket" />
                  &nbsp;&nbsp;Register
                </button>
              </div>
              <div className="mt-5">
                <button
                  onClick={() => window.location.href = "/"}
                  className="border-2 border-amber-400 btn-warning text-white py-1 w-full rounded-md hover:bg-amber-600 hover:text-indigo-700 font-semibold"
                >
                  <i className="fa-solid fa-right-to-bracket" />
                  &nbsp;&nbsp;Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
