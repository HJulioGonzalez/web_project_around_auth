import { useEffect } from "react";
function InfoTooltip(props) {
  const { handleClosePopup } = props;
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
        <p className="InfoTooltip__message-content">
          !Correct! You are
          <br />
          succesfully registered.
        </p>
      </div>
    </div>
  );
}

export default InfoTooltip;
