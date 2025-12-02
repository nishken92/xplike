import React from "react";
import myPhoto from "./images/ken3.png";  // import the image file

function Psptimg() {
  return (
    <div className="passport-img">
      <img src={myPhoto} alt="Example" width="80" height="65" class="move-image" />
      <div class="img-title">Documents</div>
    
    </div>
  );
}

export default Psptimg;
