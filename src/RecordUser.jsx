import "./RecordUser.css";

//age, allergies (medication & food), chronic conditions, underlying illnesses
function RecordUser() {
  return (
    <>
      <div className="form-container">
        <h2>Medical Data Form</h2>
        <input
      
          className="age"
          placeholder="Please enter your age"
        />

        <div className="info-container">
        <h3>If you have multiple conditions, please separate them with a comma</h3>
        <input
          type="text"
          className="allergies"
          placeholder="Do you have any food allergies?"
        />

        <input
          type="text"
          className="allergies"
          placeholder="Do you have any drug allergies?"
        />

        <input
          type="text"
          className="underlyingIllnesses"
          placeholder="Do you have any underlying illnesses?"
        />


        </div>

        <button className="submit-form">Submit</button>
      </div>
    </>
  );
}

export default RecordUser;
