import React from 'react';

function Login() {
  return (
    <div className="login">
      <h1>Login</h1>
      <form method="post">
        <input type="text" name="u" placeholder="UserName" required="required" />
        <input type="text" name="p" placeholder="Password" required="required" />
        <button type="submit" className="btn btn-primary btn-block btn-large">
          Let me in
        </button>
      </form>
    </div>
  );
}

export default Login;
