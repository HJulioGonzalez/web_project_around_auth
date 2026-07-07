import { useState } from "react";
export function formValidator(){
    const [formValidation, setFormValidation] = useState(false);
    const [emailErrorMessage, setEmailErrorMessage] = useState(`-❌ Insert valid email`);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState(`-❌ Insert password (min 8 characters)`);
  const [emailValidationState, setEmailValidationState] = useState(false);
  const [passwordValidationState, setPasswordValidationState] = useState(false);
  const handleError = (e) => {
    console.log(e.target.checkValidity())
    if (e.target.name === "userEmail" && e.target.checkValidity()){
      setEmailErrorMessage("-✅ Valid email");
      setEmailValidationState(e.target.checkValidity());
    } 
    else if (e.target.name === "userEmail" && !e.target.checkValidity()) {
      setEmailErrorMessage(`-❌ Invalid email, please check!`);
      setEmailValidationState(e.target.checkValidity());
    }
    if (e.target.name === "userPassword" && e.target.checkValidity()){
      setPasswordErrorMessage("-✅ Valid password");
        setPasswordValidationState(e.target.checkValidity());
    } else if (e.target.name === "userPassword" && !e.target.checkValidity()) {
      setPasswordErrorMessage(`-❌ Invalid password, must be (min 8 characters)`);
      setPasswordValidationState(e.target.checkValidity());
    }
  }

  return {formValidation, setFormValidation, emailErrorMessage, passwordErrorMessage, handleError, emailValidationState, passwordValidationState}
}
