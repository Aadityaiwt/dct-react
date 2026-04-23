import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Signup.css";
import CheckIcon from "@mui/icons-material/Check";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.password === ""
    ) {
      toast.error("All fields are required");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    toast.success("Signup Successfully");
    navigate("/login");
  };

  return (
    <>
      <div className="signup-outer">
        <div className="signup-left">
          <div className="sign-up-logo-outer">
            <img src="/favicon.svg" alt="" />
          </div>
          <div className="sign-up-text">
            <CheckIcon style={{color: "red"}}/> Create Account <br />
            <CheckIcon style={{color: "red"}}/> Create Account <br />
            <CheckIcon style={{color: "red"}}/> Create Account <br />
            <CheckIcon style={{color: "red"}}/> Create Account <br />
          </div>
        </div>

        <div className="signup-right">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
          />{" "}
          <br />
          <br />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
          />{" "}
          <br />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
          />{" "}
          <br />
          <br />
          <button onClick={handleSignup}>SignUp</button>
        </div>
      </div>
    </>
  );
};

export default Signup;
