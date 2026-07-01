import { useEffect, useState } from "react";
function InfoTooltip(props) {
  const { handleClosePopup } = props;
  const [spinner, setSpinner] = useState(false);
  function handleSpinner() {
    setTimeout(() => {
      setSpinner(true);
    }, 2000);
  }
  function handleSpinnerClose() {
    setSpinner(false);
  }
  useEffect(() => {
    const escClosing = (event) => {
      event.key === "Escape" && handleClosePopup();
    };
    window.addEventListener("keydown", escClosing);
    return () => {
      window.removeEventListener("keydown", escClosing);
    };
  }, []);
  return (
    <div className="InfoTooltip">
      <div className="InfoTooltip__message">
        <button
          className="InfoTooltip__closebuttton"
          onClick={() => {
            handleClosePopup();
          }}
        ></button>
        <div className="InfoTooltip__message-symbol"></div>
        <p className="InfoTooltip__message-content" onClick={handleSpinner}>
          !Correct! You are
          <br />
          succesfully registered.
        </p>
        {spinner && <p onClick={handleSpinnerClose}>Loading...</p>}
      </div>
    </div>
  );
}

export default InfoTooltip;
