import React, { useState, useContext, useEffect } from "react";
import Popup from "./components/Popup/Popup";
import NewCard from "../NewCard/NewCard";
import EditProfile from "../EditProfile/EditProfile";
import EditAvatar from "../Avatar/EditAvatar";
import Card from "../Card/Card";
// import InfoTooltip from "../InfoTooltip/InfoTooltip.jsx";
import { CurrentUserContext } from "../../contexts/CurrentUserContext.js";
import { api } from "../../utils/api.js";

export default function Main(props) {
  const {
    onClosePopup,
    onOpenPopup,
    popup,
    cards,
    popUpSuccessful,
    setpopUpSuccessful,
    userData,
  } = props;

  // function handleClosePopup() {
  //   setpopUpSuccessful(false);
  // }

  const currentUserInfo = useContext(CurrentUserContext);
  useEffect(() => {
    async function fetchUserData() {
      try {
        const userDataInfo = await api.getUserInfo();
        const cardsDataInfo = await api.getCardInfo();
        setTimeout(() => {
          setpopUpSuccessful(true);
          currentUserInfo.setLogoutState(true);
        }, 4000);
        currentUserInfo.setCurrentUser(userDataInfo);
        currentUserInfo.setCards(cardsDataInfo);
      } catch (err) {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      }
    }
    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [editPicIconState, setEditPicIcon] = useState(null);
  const newCardPopup = { title: "New Place", children: <NewCard /> };
  const editProfileInfo = { title: "Edit Profile", children: <EditProfile /> };
  const editProfileImg = {
    title: "Change Profile Photo",
    children: <EditAvatar />,
  };

  const { currentUser } = React.useContext(CurrentUserContext);
  const { name, about, avatar } = currentUser;

  function handleEditIcon() {
    setEditPicIcon(true);
  }

  function handleEditIconClose() {
    setEditPicIcon(null);
  }
  return (
    <>
      {popUpSuccessful && (
        <main className="content">
          <div className="author">
            {
              <>
                <img
                  src={avatar}
                  alt="AuthorPicture"
                  className="author__picture"
                  onMouseEnter={handleEditIcon}
                />
                {editPicIconState && (
                  <div
                    className="author__picture-edit-icon"
                    onMouseLeave={handleEditIconClose}
                    onClick={() => onOpenPopup(editProfileImg)}
                  ></div>
                )}
                <div className="author__info">
                  <div className="author__info-title">
                    <p className="author__info-name">{name}</p>
                    <div
                      className="author__editbutton"
                      onClick={() => {
                        onOpenPopup(editProfileInfo);
                      }}
                    ></div>
                  </div>
                  <p className="author__info-job">
                    {about}, email: {userData.email}
                  </p>
                  <div
                    className="author__add-button author__add-button_resolution_725"
                    onClick={() => onOpenPopup(newCardPopup)}
                  ></div>
                </div>
                <div
                  className="author__add-button author__add-button_resolution_1180"
                  onClick={() => onOpenPopup(newCardPopup)}
                ></div>
              </>
            }
          </div>
          <ul className="venues">
            {cards.map((card) => (
              <Card key={card._id} card={card} />
            ))}
          </ul>
          {popup && (
            <Popup onClose={onClosePopup} title={popup.title}>
              {popup.children}
            </Popup>
          )}
        </main>
      )}
      {!popUpSuccessful && <div className="content__loading"></div>}
    </>
  );
}
