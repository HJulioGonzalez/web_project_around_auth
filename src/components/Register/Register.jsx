import InfoTooltip from "../InfoTooltip/InfoTooltip";
import { Link } from "react-router-dom";
import { useState } from "react";
function Register({ handleRegistration }) {
  const [popUpSuccessful, setpopUpSuccessful] = useState(null);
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
    handleRegistration(data);
  };
  function handleRegistryPopup() {

  }
  return (
    <div className="register">
      <p className="register__title">Register</p>
      <form action="" className="register__form" onSubmit={handleSubmit}>
        <input
          type="email"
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
        />
        <button type="submit" className="register__button">
          SIGN UP
        </button>
      </form>
      <div className="register__signup">
        <p className="register__signup-text" >
          Already a member?{" "}
          <Link to="/signin" className="register__signup-link">
            Log in here
          </Link>
        </p>
      </div>
      (popUpSuccessful && <InfoTooltip/>)
    </div>
  );
}

export default Register;
