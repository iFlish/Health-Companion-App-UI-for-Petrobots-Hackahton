import { useState } from "react";
import Login from "./Login";
import ForgetPassword from "./ForgetPassword";
import MainMenu from "./MainMenu";
import MedCon from "./MedCon";
import NearHosp from "./NearHosp";
import Reminder from "./Reminder";

import UserProfile from "./UserProfile";
import RecordUser from "./RecordUser";

function App() {
  const [activeComponent, setActiveComponent] = useState("Login");
  const [activeSection, setActiveSection] = useState("MedCon"); // 

  return (
    <>
      {activeComponent === "Login" && <Login setActiveComponent={setActiveComponent} />}
      {activeComponent === "ForgetPassword" && <ForgetPassword setActiveComponent={setActiveComponent} />}

      {activeComponent === "MainMenu" && (
        <div className="app-container">
          <MainMenu setActiveComponent={setActiveSection} />

          
          <div className="content">
            {activeSection === "MedCon" && <MedCon />}
            {activeSection === "NearHosp" && <NearHosp />}
            {activeSection === "Reminder" && <Reminder />}
          
            {activeSection === "User" && <UserProfile />}
            {activeSection ==="RecordUser" && <RecordUser/>}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
