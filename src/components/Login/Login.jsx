import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import Popup from "../Main/components/Popup/Popup";
import InfoTooltip from "../InfoTooltip/InfoTooltip.jsx";
import { CurrentUserContext } from "../../contexts/CurrentUserContext.js";
function Login({ handleLogin, popUpSuccessful, setpopUpSuccessful }) {
  const currentUserInfo = useContext(CurrentUserContext);
  currentUserInfo.setErrorClass(".login__form-error");
  const [popup, setPopup] = useState(null);
  function handleClosePopup() {
    setPopup(null);
  }
  function handleOpenPopup(popup) {
    setPopup(popup);
  }
  const Tooltip = {
    title: "",
    children: <InfoTooltip />,
  };
  const [data, setData] = useState({
    userEmail: "",
    userPassword: "",
  });
  const handleChange = (e) => {
    currentUserInfo.handleError(e);
    currentUserInfo.setFormValidation(loginForm.checkValidity());
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // handleLogin(data);
  };
  function handleClosePopup() {
    setpopUpSuccessful(false);
  }
  function button() {
    console.log("button clicked");
  }
  return (
    <div className="login">
      <p className="login__title">Sign In</p>
      <form
        action=""
         id="loginForm"
        className="login__form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          type="email"
          name="userEmail"
          className="login__form-input"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="userPassword"
          className="login__form-input"
          placeholder="Password"
          onChange={handleChange}
        />
        <span className="login__form-error">{currentUserInfo.emailErrorMessage}</span>
        <span className="login__form-error">{currentUserInfo.passwordErrorMessage}</span>
        <button className="login__button" type="submit" disabled={!currentUserInfo.formValidation}>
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
