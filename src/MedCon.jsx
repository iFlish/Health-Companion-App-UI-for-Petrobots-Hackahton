import "./MedCon.css";
import plus from "./assets/plus.png";
import robot from "./assets/robot-input.png";
import user from "./assets/user-input.png";

function MedCon() {
  return (
    <div className="MedCon-container">
      <div className="chat-container">
        <div className="chat-section">
          <div className="user-input">
            <img src={user}></img>
            <p>I have stage 3 cancer, will I live?</p>
          </div>

          <div className="bot-input">
            <img src={robot}></img>
            <p>Nope</p>
          </div>

          <div className="user-input">
            <img src={user}></img>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
              natus sed non, tenetur repudiandae nemo nam deserunt soluta
              perspiciatis dolorem. Accusantium vel inventore deserunt, maxime
              quibusdam enim quaerat harum magnam.
            </p>
          </div>

          <div className="bot-input">
            <img src={robot}></img>
            <p>yes</p>
          </div>

          <div className="bot-input">
            <img src={robot}></img>
            <p>yes</p>
          </div>

          <div className="bot-input">
            <img src={robot}></img>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
              perferendis nihil cum provident soluta dolores obcaecati
              voluptates quod eum animi, architecto quia quaerat. Eos excepturi
              et sequi quibusdam voluptatem veniam?
            </p>
          </div>
          <div className="bot-input">
            <img src={robot}></img>
            <p>yes</p>
          </div>
          <div className="bot-input">
            <img src={robot}></img>
            <p>yes</p>
          </div>
        </div>

        <div className="query">
          <input
            type="text"
            className="query-box"
            placeholder="How Can I Help You?"
          />
          <div className="new-query">
            <img className="plus-symbol" src={plus}></img>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MedCon;
