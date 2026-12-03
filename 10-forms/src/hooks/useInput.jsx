import { useState } from "react";


export const useInput = (defaultValue) => {
    const [input, setInput] = useState(defaultValue);
    const [error, setError] = useState(false);

    function handleInput(e) {
        setError(false);
        setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleInputValidation(identifier) {
        if (identifier == 'email') {
            const emailIsValid = input.email.includes('@') && input.email.length > 2;
            if (!emailIsValid) {
                setError(true);
            }
            else {
                setError(false);
            }
            return;
        }
        if (identifier == 'password') {
            const passwordIsValid = input.password.length > 3;
            if (!passwordIsValid) {
                setError(true);
            }
            else {
                setError(false);
            }
            return;
        }
    }

    return {
        input,
        handleInput,
        handleInputValidation
    }
}
