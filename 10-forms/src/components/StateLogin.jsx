import { useState } from "react";
import Input from "./Input";
import { useInput } from "../hooks/useInput";

export default function Login() {
  const [input, setInput] = useState({ email: '', password: '' });
  const [error, setError] = useState({ email: false, password: false });

  const {} = useInput()

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.email || !input.password) {
      console.log("Please fill the required fields")
      return;
    }
    console.log(input);
  }

  function handleInput(e) {
    setError((prev) => ({ ...prev, [e.target.name]: false }));
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleInputValidation(identifier) {
    if (identifier == 'email') {
      const emailIsValid = input.email.includes('@') && input.email.length > 2;
      if (!emailIsValid) {
        setError((prev) => ({ ...prev, email: true }));
      }
      else {
        setError((prev) => ({ ...prev, email: false }));
      }
      return;
    }

    if (identifier == 'password') {
      const passwordIsValid = input.password.length > 3;
      if (!passwordIsValid) {
        setError((prev) => ({ ...prev, password: true }));
      }
      else {
        setError((prev) => ({ ...prev, password: false }));
      }
      return;
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label={'Email'}
          identifier={'email'}
          handleInput={handleInput}
          handleInputValidation={handleInputValidation}
          error={error}
        />

        <Input
          label={'Password'}
          identifier={'password'}
          handleInput={handleInput}
          handleInputValidation={handleInputValidation}
          error={error}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
