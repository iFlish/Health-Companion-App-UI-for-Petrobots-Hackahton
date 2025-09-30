import "./NearHosp.css";

function NearHosp() {
  return (
    <div className="Main-Container-Map">
      <div className="map-box-container">
        <p>MAP BOX</p>
      </div>

      <div className="input-map-container">
        <input
          className="input-map"
          placeholder="Enter in your location"
        ></input>
      </div>
    </div>
  );
}

export default NearHosp;
