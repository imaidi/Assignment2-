import React from "react";

// Create our Button component as a functional component.
const Button = ({ label, ClickHandle }) => {
  return (
    <button
      className="ButtonStyle"
      value={label}
      onClick={ClickHandle}
    >
      {label}
    </button>
  );
};

// Export our button component.
export default Button;
