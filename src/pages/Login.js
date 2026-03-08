import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {
    navigate("/profile",{
      state:{
        name:"User",
        email:email
      }
    });
  };

  return (
    <div className="screen">

      <h2>Signin to your PopX account</h2>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <input
        placeholder="Email address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button
        className="primary"
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default Login;