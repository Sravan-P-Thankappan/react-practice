import React from 'react'

function Input({ label, identifier, handleInput, handleInputValidation, error }) {

    return (
        <div className="control no-margin">
            <label htmlFor={identifier}>{label}</label>
            <input
                onChange={handleInput}
                onBlur={() => handleInputValidation(identifier)}
                id={identifier} type={identifier} name={identifier} />
            <div className="control-error">
                {error[identifier] && <p>Please enter a valid {identifier}</p>}
            </div>
        </div>
    )
}

export default Input