import "./Login.css";

function Login({ setActiveComponent }) {
  return (
    <div className="login-container">
      <h1>MyHealth</h1>
      <input className="E-mail" placeholder="Enter your Email address" />
      <input className="password" placeholder="Enter your password" />
      <button className="login-button" onClick={() => setActiveComponent("MainMenu")}>
        Login
      </button>
      <button className="register-button">Register</button>
      <p className="ForgotPassword" onClick={() => setActiveComponent("ForgetPassword")}>
        Forgot Password?
      </p>
    </div>
  );
}

export default Login;
