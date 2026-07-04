import { useContext } from "react";
import { CurrentUserContext } from "../../contexts/CurrentUserContext.js";
export default function DeleteConfirmation(props) {
  const { card } = props;
  const currentUser = useContext(CurrentUserContext);

  return (
    <form
      className={"popup-delete__container"}
      onSubmit={(e) => {
        e.preventDefault();
        currentUser.handleCardDelete(card);
      }}
    >
      <button className={"popup-delete__container-button"}>Yes</button>
    </form>
  );
}
