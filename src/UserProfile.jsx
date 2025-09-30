import "./UserProfile.css";

function UserProfile() {
  return (
    <div className="profile-container">
      <div className="account-info">
        <div className="title-row">
          {" "}
          <p>Account Information</p>
        </div>
        <div className="info-container">
          <div className="info-category-column">Email :</div>

          <div className="info-column">TianenmenSquare@gmail.com</div>
        </div>
      </div>

      <div className="medical-info">
        <div className="title-row">
          <p>Medical Related Information</p>
        </div>
        <div className="info-container">
          <div className="info-category-column">Allergies :</div>

          <div className="info-column">Girls</div>
          
          <div className="info-category-column">Chronic Conditions :</div>

          <div className="info-column">-</div>

          <div className="info-category-column">Underlying Illnesses :</div>

          <div className="info-column">-</div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
