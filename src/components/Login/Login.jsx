import { Link } from "react-router-dom";
import { useState } from "react";
import InfoTooltip from "../InfoTooltip/InfoTooltip.jsx";
import {useFormValidator} from "../../utils/formValidation.js";
function Login({ handleLogin, popUpSuccessful, setpopUpSuccessful }) {
  const {formValidation, setFormValidation, emailErrorMessage, passwordErrorMessage, handleError, emailValidationState, passwordValidationState} = useFormValidator();
  const [data, setData] = useState({
    userEmail: "",
    userPassword: "",
  });
  const handleChange = (e) => {
     handleError(e);
    setFormValidation(e.target.form.checkValidity());
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(data);
  };
  function handleClosePopup() {
    setpopUpSuccessful(false);
  }
  return (
    <div className="login">
      <p className="login__title">Sign In Form</p>
      <form
        action=""
         id="loginForm"
        className="login__form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          type="email"
          required
          name="userEmail"
          className="login__form-input"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          required
          name="userPassword"
          className="login__form-input"
          placeholder="Password"
          onChange={handleChange}
          minLength={8}
        />
        <span className={emailValidationState?"login__form-error--resolved":"login__form-error"}>{emailErrorMessage}</span>
        <span className={passwordValidationState?"login__form-error--resolved":"login__form-error"}>{passwordErrorMessage}</span>
        <button className="login__button" type="submit" disabled={!formValidation}>
          LOG IN
        </button>
      </form>
      <div className="login__signup">
        <p className="login__signup-text">
          Still not a member yet?{" "}
          <Link to="/signup" className="login__signup-link">
            Sign up here
          </Link>
        </p>
      </div>
      {popUpSuccessful && <InfoTooltip handleClosePopup={handleClosePopup} />}
    </div>
  );
}

export default Login;
