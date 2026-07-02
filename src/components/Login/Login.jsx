import { Link } from "react-router-dom";
import { useState } from "react";
import Popup from "../Main/components/Popup/Popup";
import InfoTooltip from "../InfoTooltip/InfoTooltip.jsx";
function Login({ handleLogin, popUpSuccessful, setpopUpSuccessful }) {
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
  function button() {
    console.log("button clicked");
  }
  return (
    <div className="login">
      <p
        className="login__title"
        // onClick={() => {
        //   setPopup(true);
        // }}
      >
        Sign In
      </p>
      <form
        action=""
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
        <button className="login__button" type="submit">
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
