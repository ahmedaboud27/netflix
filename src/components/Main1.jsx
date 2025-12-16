import React, { useState, useEffect } from "react";


export default function Main1() {
  const [showVideo, setShowVideo] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(true), 2000); // بعد 3 ثواني
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="main-wrapper">
      {!showVideo && (
        <img src="https://occ-0-55-784.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABZ2qkBcVlNeYFGMQUMaH54m4-dN1Z_syrsYm5yMEuGqvv3f0XO8h76xDsJod-ycg2sDjObbYtrHtikLbUOyqodH0Hr_OetolTxbK.webp?r=d31" className="bg-image" alt="background" />
        
      )}
      <img src="logo.png" alt="logo" className="raw1"/>
          <img src="raw.png" className="raw" alt="raw" />
          <h3 className="title1">Macarena is back in prison but depressed by the latest events. The infiltrated policewoman continues her investigation, she is in trouble because Zulema does not trust her. Sole has a new friend.</h3>
          <button className="playbtn">
            <img src="play.svg" alt="Play" className="play-icon" />
            Reading
          </button>
          <button className="info-btn">
            <img src="info.svg" alt="Info" className="info-icon" />
            More information
          </button>


      {showVideo && (
        <div className={`video-wrapper ${loaded ? "show" : "hide"}`}>
          <video
            autoPlay
            muted={muted}
            loop
            playsInline
            className="bg-video"
            onCanPlay={() => setLoaded(true)}
          >
            <source src="trailer.mp4" type="video/mp4" />
          </video>
          
          <button className="mute-btn" onClick={() => setMuted(!muted)}>
            {muted ? <img src="mute.svg" alt="Muted" /> : <img src="volume.svg" alt="Unmuted" />}
          </button>
          <h4 className="a18">| 18+</h4>
        </div>
      )}
    </div>
  );
}