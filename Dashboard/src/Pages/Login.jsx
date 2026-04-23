import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (
  savedUser &&
  savedUser.email === formData.email &&
  savedUser.password === formData.password
){
      Swal.fire({
        icon: "question",
        title: "Do you want to login?",
        showCancelButton: true,
        confirmButtonText: "Yes! Login",
      }).then((result) => {
        if (result.isConfirmed) {
          toast.success("Login Successfully");
          navigate("/dashboard");
        }
      });

    } else {
      toast.error("Invalid email or password");
    }
  };
  return (
    <>
      <h2>Login</h2>

      <div className="login-outer">
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <button onClick={handleLogin}>Login</button>
      </div>
    </>
  );
};

export default Login;
