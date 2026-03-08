import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");

  const handleSignup = () => {

    navigate("/profile",{
      state:{
        name:name,
        email:email
      }
    });

  };

  return (
    <div className="screen">

      <h2>Create your PopX account</h2>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input placeholder="Phone number" />

      <input
        placeholder="Email address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input type="password" placeholder="Password" />

      <input placeholder="Company name" />

      <p>Are you an Agency?</p>

      <label>
        <input type="radio" name="agency"/> Yes
      </label>

      <label>
        <input type="radio" name="agency"/> No
      </label>

      <button
        className="primary"
        onClick={handleSignup}
      >
        Create Account
      </button>

    </div>
  );
}

export default Signup;