import "./MainMenu.css";
import chatbot from "./assets/chat-bot.png";
import hospital from "./assets/hospital.png";
import reminder from "./assets/reminder.png";
import records from "./assets/records.png";
import user from "./assets/user.png";

function MainMenu({ setActiveComponent }) {
  return (
    <div className="MainMenu-container">
      <div className="sidebar">
        <div className="top">
          <div className="menu-options" onClick={() => setActiveComponent("MedCon")}>
            <img src={chatbot} alt="Chatbot" />
            <p>MedCon</p>
          </div>

          <div className="menu-options" onClick={() => setActiveComponent("NearHosp")}>
            <img src={hospital} alt="Nearest Hospital" />
            <p>Nearest Hospital</p>
          </div>

          <div className="menu-options" onClick={() => setActiveComponent("RecordUser")}>
            <img src={records} alt="Records" />
            <p>Records</p>
          </div>

          <div className="menu-options" onClick={() => setActiveComponent("Reminder")}>
            <img src={reminder} alt="Reminder" />
            <p>Reminder</p>
          </div>
        </div>

        <div className="bottom">
          <div className="user" onClick={() => setActiveComponent("User")}>
            <img src={user} alt="User" />
            <p>Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainMenu;
