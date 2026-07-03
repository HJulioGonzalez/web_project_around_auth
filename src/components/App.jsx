import { useEffect, useState, createContext } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import "../../src/index.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login.jsx";
import Register from "./Register/Register.jsx";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute.jsx";

import { api } from "../utils/api.js";
import * as api2 from "../utils/api2.js";
import { CurrentUserContext } from "../contexts/CurrentUserContext.js";
import * as auth from "../utils/auth.js";
import { setToken, getToken } from "../utils/token.js";
function App() {
  const [currentUser, setCurrentUser] = useState("");
  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);
  const [loadingState, setLoadingState] = useState(null);
  const [userData, setUserData] = useState({ email: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [popUpSuccessful, setpopUpSuccessful] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const [messageState, setMessageState] = useState(true);
  const [unsuccessfulMessage, setUnsuccessfulMessage] = useState("");
  let userEmailField = document.getElementById("user-email");
  useEffect(() => {
    const jwt = getToken();

    if (!jwt) {
      return;
    }

    // TODO: maneja JWT
    api2
      .getUserInfo(jwt)
      .then(({ data }) => {
        // si la respuesta es exitosa, inicia la sesión del usuario, guarda sus
        // datos en el estado y lo dirige a /.
        setIsLoggedIn(true);
        setUserData({ email: data.email });
        navigate("/");
      })
      .catch(console.error);
  }, []);
  const navigate = useNavigate();
  useEffect(() => {
    handleLoading(true);
    api
      .getUserInfo()
      .then((data) => {
        setTimeout(() => {
          handleCloseLoading();
          setCurrentUser(data);
        }, 3000);
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
    api
      .getCardInfo()
      .then((data) => {
        setTimeout(() => {
          setCards(data);
        }, 3000);
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  }, []);
  const handleUpdateUser = (data) => {
    api
      .setUserInfo(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  };
  const handleUpdateAvatar = (data) => {
    api
      .setNewAvatar(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  };
  const handleNewCard = (data) => {
    api
      .setNewCard(data)
      .then((newCard) => {
        setCards([newCard, ...cards]);
        handleClosePopup();
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  };
  function handleOpenPopup(popup) {
    setPopup(popup);
  }
  function handleClosePopup() {
    setPopup(null);
  }
  function handleLoading(loadingState) {
    setLoadingState(loadingState);
  }
  function handleCloseLoading() {
    setLoadingState(null);
  }
  async function handleCardLike(card) {
    await api
      .changeLikeStatus(card._id, !card.isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? newCard : currentCard,
          ),
        );
      })
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  }
  async function handleCardDelete(card) {
    await api
      .deleteCard(card._id)
      .then(() =>
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        ),
      )
      .catch((err) => {
        console.log(`Error: ${err} - ${err.status}`);
        return [];
      });
  }
  const handleRegistration = ({ userEmail, userPassword }) => {
    auth
      .register(userEmail, userPassword)
      .then(() => {
        setpopUpSuccessful(true);
        setTimeout(() => {
          setSpinner(true);
        }, 2000);
        setTimeout(() => {
          setpopUpSuccessful(false);
          setSpinner(false);
          navigate("/signin");
        }, 5000);
      })
      .catch((err) => {
        if (err.status === 400) {
          console.log(
            "Error " +
              err.status +
              ". One of the fields was filled incorrectly.",
          );
          setpopUpSuccessful(true);
          setMessageState(false);
          setUnsuccessfulMessage("One of the fields was filled incorrectly.");
        } else {
          console.log(err.message || "Something went wrong");
        }
      });
  };
  const handleLogin = ({ userEmail, userPassword }) => {
    auth
      .authorize(userEmail, userPassword)
      .then((data) => {
        if (data.token) {
          setUserData({ email: userEmail, authToken: data.token });
          setToken(data.token);
          setIsLoggedIn(true);
          setTimeout(() => {
            navigate("/");
          }, 3000);
        }
      })
      .catch((err) => {
        if (err.status === 400) {
          console.log(
            "Error " +
              err.status +
              ". One or more fields have not been provided.",
          );
          setpopUpSuccessful(true);
          setMessageState(false);
          setUnsuccessfulMessage("One or more fields have not been provided.");
        } else if (err.status === 401) {
          console.log(
            "Error " +
              err.status +
              ". No user was found with the specified email address or wrong email or password.",
          );
          setpopUpSuccessful(true);
          setMessageState(false);
          setUnsuccessfulMessage(
            "No user was found with the specified email address or wrong email or password.",
          );
        } else {
          console.log(err.message || "Something went wrong");
        }
      });
  };
  return (
    <>
      <CurrentUserContext.Provider
        value={{
          currentUser,
          handleUpdateUser,
          handleUpdateAvatar,
          handleNewCard,
          handleCardLike,
          handleCardDelete,
          spinner,
          messageState,
          setMessageState,
          unsuccessfulMessage,
          handleOpenPopup,
          popup,
        }}
      >
        <div className="page">
          <Header />
          <Routes>
            <Route
              path="/signin"
              element={
                <Login
                  handleLogin={handleLogin}
                  popUpSuccessful={popUpSuccessful}
                  setpopUpSuccessful={setpopUpSuccessful}
                />
              }
            ></Route>
            <Route
              path="/signup"
              element={
                <Register
                  handleRegistration={handleRegistration}
                  popUpSuccessful={popUpSuccessful}
                  setpopUpSuccessful={setpopUpSuccessful}
                />
              }
            ></Route>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Main
                    cards={cards}
                    userData={userData}
                    onOpenPopup={handleOpenPopup}
                    popup={popup}
                    onClosePopup={handleClosePopup}
                  />
                </ProtectedRoute>
              }
            ></Route>
            {/* <Route path="/" element={<Main cards={cards} />}></Route> */}
            <Route path="*" element={<Navigate to="/signin" replace />}></Route>
          </Routes>
          <Footer />
        </div>
      </CurrentUserContext.Provider>
    </>
  );
}

export default App;
