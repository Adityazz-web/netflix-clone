// import React from 'react'
// import "./Login.css"
// import logo from "../../assets/assets/logo.png"
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // You can add validation or API login here
//     navigate("/home"); // redirect to home page
//   };

//   return (
//     <div className='login'>
//       <img src={logo} className='login-logo' alt="Netflix Logo" />      
//       <div className="login-form">
//         <h1>Sign In</h1>
//         <form onSubmit={handleSubmit}>
//           <input type="email" placeholder='Email' />
//           <input type="password" placeholder='Password'/>
//           <button type="submit">Sign In</button>

//           <div className="form-help">
//             <label>
//               <input type="checkbox" /> Remember me
//             </label>
//             <p>Need help?</p>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login



import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/assets/logo.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [signState, setSignState] = useState("Sign In");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add validation or API login here later
    navigate("/home"); // redirect to home page
  };

  return (
    <div className="login">
      {/* Background Overlay */}
      <div className="login-bg-overlay"></div>

      {/* Netflix Logo */}
      <img src={logo} alt="Netflix Logo" className="login-logo" />

      {/* Login Container */}
      <div className="login-container">
        <h1>{signState}</h1>

        <form onSubmit={handleSubmit}>
          {signState !== "Sign In" && (
            <input type="text" placeholder="Username" required />
          )}

          <input type="email" placeholder="Email or phone number" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="login-btn">
            {signState}
          </button>

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <p>Need help?</p>
          </div>
        </form>

        <div className="login-footer">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign up now</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setSignState("Sign In")}>Sign in</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
