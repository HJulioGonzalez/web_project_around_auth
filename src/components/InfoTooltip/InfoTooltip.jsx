import { useEffect, useContext } from "react";
import { CurrentUserContext } from "../../contexts/CurrentUserContext.js";
function InfoTooltip(props) {
  const currentUser = useContext(CurrentUserContext);

  const successfulMessage = "!Correct! You are\nsuccesfully registered.!";

  const { handleClosePopup } = props;
  useEffect(() => {
    const escClosing = (event) => {
      event.key === "Escape" && handleClosePopup();
    };
    window.addEventListener("keydown", escClosing);
    return () => {
      window.removeEventListener("keydown", escClosing);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="InfoTooltip">
      <div className="InfoTooltip__message">
        <button
          className="InfoTooltip__closebutton"
          onClick={handleClosePopup}
        ></button>
        <div
          className={`InfoTooltip__${currentUser.messageState ? `` : `error-`}message-symbol`}
        ></div>
        <p className="InfoTooltip__message-content">
          {currentUser.messageState && successfulMessage}
          {!currentUser.messageState && currentUser.unsuccessfulMessage}
        </p>
        {currentUser.spinner && (
          <p className="InfoTooltip__message-loading"></p>
        )}
      </div>
    </div>
  );
}

export default InfoTooltip;
