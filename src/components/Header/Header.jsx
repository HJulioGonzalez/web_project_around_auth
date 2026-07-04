export default function Header({ logOutState, setLogoutState }) {
  return (
    <header className="header">
      <p className="header__text">Around the World</p>
      <p className="header__text-country">The Australian Territory SA</p>
      {logOutState && (
        <button
          className="header__log-out"
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
        >
          LOG OUT
        </button>
      )}
    </header>
  );
}
