import { Link } from "react-router-dom";
function Login() {
  return (
    <div className="login">
      <p className="login__title">Sign In</p>
      <form action="" className="login__form">
        <label htmlFor="userEmail" className="login__form-label">
          Email
        </label>
        <input
          type="email"
          required
          name="userEmail"
          className="login__form-input"
        />
      </form>
      <div className="login__signup">
        <p className="login__signup-text">Still not a member yet? </p>
        <Link to="/signup" className="login__signup-link">
          Sign up here
        </Link>
      </div>
    </div>
  );
}

export default Login;
