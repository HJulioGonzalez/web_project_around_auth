import InfoTooltip from "../InfoTooltip/InfoTooltip";
import { Link } from "react-router-dom";
import { useState } from "react";
function Register({ handleRegistration, popUpSuccessful, setpopUpSuccessful }) {
  const [data, setData] = useState({
    userEmail: "",
    userPassword: "",
  });
  const [formValidation, setFormValidation] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState(`-❌ Insert valid email`);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState(`-❌ Insert password (min 8 characters)`);
  const handleChange = (e) => {
    // console.log(e.target.id);
    // console.log(e.target.validationMessage);
    handleError(e);
    setFormValidation(registerForm.checkValidity());
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleError = (e) => {
    if (e.target.id === "user-email" && e.target.checkValidity()){
      setEmailErrorMessage("-✅ Valid email")
    } else {
      setEmailErrorMessage(`-❌ Insert valid email`)
    }
    if (e.target.id === "user-password" && e.target.checkValidity()){
      setPasswordErrorMessage("-✅ Valid password")
    } else {
      setPasswordErrorMessage(`-❌ Insert password (min 8 characters)`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // handleRegistration(data);
  };
  function handleRegistryPopup() {
    setpopUpSuccessful(true);
  }
  function handleClosePopup() {
    setpopUpSuccessful(false);
  }
  return (
    <div className="register">
      <p className="register__title">Register</p>
      <form
        action=""
        id="registerForm"
        className="register__form"
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          id="user-email"
          required
          name="userEmail"
          className="register__form-input"
          placeholder="Email"
          onChange={handleChange}
        />
        
        <input
          type="password"
          id="user-password"
          required
          name="userPassword"
          className="register__form-input"
          placeholder="Password"
          onChange={handleChange}
          minLength={8}
        />
        <span className="register__form-error">{emailErrorMessage}</span>
        <span className="register__form-error">{passwordErrorMessage}</span>
        <button type="submit" className="register__button" disabled={!formValidation}>
          SIGN UP
        </button>
      </form>
      <div className="register__signup">
        <p className="register__signup-text">
          Already a member?
          <Link to="/signin" className="register__signup-link">
            Log in here
          </Link>
        </p>
      </div>
      {popUpSuccessful && <InfoTooltip handleClosePopup={handleClosePopup} />}
    </div>
  );
}

export default Register;
