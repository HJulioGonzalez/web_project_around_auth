import InfoTooltip from "../InfoTooltip/InfoTooltip";
import { Link } from "react-router-dom";
import { useState } from "react";
function Register({ handleRegistration, popUpSuccessful, setpopUpSuccessful }) {
  const [data, setData] = useState({
    userEmail: "",
    userPassword: "",
  });
  const [formValidation, setFormValidation] = useState(false);
  const handleChange = (e) => {
    console.log(e);
    // console.log(e.target.validationMessage);
    setFormValidation(registerForm.checkValidity());
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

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
          required
          name="userPassword"
          className="register__form-input"
          placeholder="Password"
          onChange={handleChange}
          minLength={8}
        />
        <span className="register__form-error"></span>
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
