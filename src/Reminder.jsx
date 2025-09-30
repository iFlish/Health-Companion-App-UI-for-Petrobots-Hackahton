// This is for first-time users

import "./Reminder.css";

function Reminder() {
  return (
    <>
      <div className="form-container">
        <h2>Critical Users</h2>

        <div className="info-container">
          <h3>Please fill in this form</h3>

          <input
            type="text"
            className="IC"
            placeholder="Please enter your IC number"
          />
          <input
            type="text"
            className="Location"
            placeholder="Please enter your location"
          />
          <input
            type="tel"
            className="Phone-Number"
            placeholder="Please enter your phone number"
          />
          <input
            type="text"
            className="Trustee1"
            placeholder="Please enter your first Medical Trustee's name"
          />
          <input
            type="text"
            className="Trustee2"
            placeholder="Please enter your second Medical Trustee's name"
          />

          <p>
            Need a reminder?
            <input type="checkbox" className="reminder-checkbox" />
          </p>
          <input
            type="text"
            className="hoursTillRemind"
            placeholder="E.g 1.30H"
          />
          <button className="submit-form">Submit</button>
        </div>
      </div>
    </>
  );
}

export default Reminder;
