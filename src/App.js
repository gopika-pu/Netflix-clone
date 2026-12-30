
import NavBar from './Components/NavBar/NavBar'
import './App.css'
import Banner from './Components/Banner/Banner'
import RowPost from './Components/RowPost/RowPost'
import Footer from "./Components/Footer/Footer";
import { action, horror, originals, comedy } from './urls'
import Login from "./Components/pop-up/login";
import React, { useState } from "react";
import Profile from "./Components/Profile/Profile";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="App relative">
      <NavBar />

      <button
        className="profile-button"
        onClick={() => setShowProfile(!showProfile)}
      >
        My Profile
      </button>

      {showProfile && (
        <Profile closePopup={() => setShowProfile(false)} />
      )}

      <Banner onLoginClick={() => setShowLogin(true)} />

      <RowPost url={originals} title="Netflix Originals" />
      <RowPost url={action} title="Action" isSmall />
      <RowPost url={comedy} title="ComedyMovies" />
      <RowPost url={horror} title="HorrorMovies" />

      {showLogin && (
        <Login closePopup={() => setShowLogin(false)} />
      )}

      <Footer />
    </div>
  );
}

export default App;
