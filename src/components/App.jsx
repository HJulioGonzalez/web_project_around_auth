import { useEffect, useState } from "react";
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
import { CurrentUserContext } from "../contexts/CurrentUserContext.js";
import * as auth from "../utils/auth.js";
function App() {
  const [currentUser, setCurrentUser] = useState("");
  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);
  const [loadingState, setLoadingState] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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
          console.log(data);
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
        navigate("/signin");
      })
      .catch(console.error);
  };
  const handleLogin = ({ userEmail, userPassword }) => {
    // si el nombre de usuario o la contraseña están vacíos, no se envía la solicitud.
    if (!userEmail || !userPassword) {
      return;
    }
    auth
      .authorize(userEmail, userPassword)
      .then((data) => {
        // Por ahora, solo registramos el dato de respuesta en la consola.
        // Pronto actualizaremos esto.
        console.log(data);
      })
      .catch(console.error);
  };
  return (
    <>
      <CurrentUserContext.Provider
        value={{
          currentUser,
          handleUpdateUser,
          handleUpdateAvatar,
          handleNewCard,
        }}
      >
        <div className="page">
          <Header />
          <Routes>
            <Route
              path="/signin"
              element={<Login handleLogin={handleLogin} />}
            ></Route>
            <Route
              path="/signup"
              element={<Register handleRegistration={handleRegistration} />}
            ></Route>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Main cards={cards} />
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
