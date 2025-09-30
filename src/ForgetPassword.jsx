import './ForgetPassword.css';

function ForgetPassword({ setActiveComponent }) {
  return (
    <div className="ForgetPassword-container">
      <h1>Reset Password</h1>
      <input className="E-mail" placeholder="Enter your E-mail" />
      <input className="password" placeholder="Enter your new password" />
      <button className="reset-button">Reset Password</button>
      <button className="reset-button" onClick={() => setActiveComponent("Login")}>
        Back to Login
      </button>
    </div>
  );
}

export default ForgetPassword;
