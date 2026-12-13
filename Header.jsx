import { useState } from "react";
import discoverNetworkLogo from "../assets/discoverNetworkLogo.jpg";

function Header() {
  const [userName, setUserName] = useState("Christus Kumar");
  const [timeStamp, setTimeStamp] = useState("Tue Sep 29 2026 18:07:44 +05:30");
  const [profileVisible, setProfileVisible]=useState(false)
  const [coords, setCoords]=useState({X:0, Y:0})
  return (
    <div className="header top-header">
      <div className="left-header">
        <img
          src={discoverNetworkLogo}
          alt="Discover Network Logo"
          className="discover-network-logo"
        />
        <div className="orange-letters">D-PAS Cert Hub</div>
      </div>
      <div className="right-header">
        <ul>
          <li>
            <b className="header-hello">
              Hello <span className="header-username">{userName}</span>!
            </b>
          </li>
          <li>
            <div className="header-timestamp-div">
              <b className="header-login-time">Last Login:</b>
              <br />
              {timeStamp}
            </div>
          </li>
          <li style={{cursor:"pointer"}} onMouseEnter={(e)=>{setCoords({X:e.clientX, Y:e.clientY}), setProfileVisible(true)}} onMouseLeave={()=>{setCoords({X:0, Y:0}),setProfileVisible(false)}}>
            <span className="header-profile-text" >
              {" "}
              <svg
                xmlns="http://w3.org"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
              </svg>{" "}
              Profile
            </span>
            {profileVisible && (
  <div
    className="hover-profile"
    style={{ top: `${coords.Y + 14}px`, right: `${Math.max(16, window.innerWidth - coords.X -20 )}px`, }}
  >
    <div className="hover-profile-header">
      <span className="hover-profile-title">Profile</span>
      <button type="button" className="hover-profile-edit" aria-label="Edit Profile">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
        </svg>
      </button>
    </div>

    <div className="hover-profile-field">
      <span className="hover-profile-label">First Name</span>
      <span className="hover-profile-value">christus</span>
    </div>

    <div className="hover-profile-field">
      <span className="hover-profile-label">Last Name</span>
      <span className="hover-profile-value">Kumar</span>
    </div>

    <div className="hover-profile-field">
      <span className="hover-profile-label">Job Title</span>
      <span className="hover-profile-value">sr developerss</span>
    </div>

    <div className="hover-profile-field">
      <span className="hover-profile-label">Email Address</span>
      <span className="hover-profile-value">chrisglobal@payhuddle.com</span>
    </div>

    <div className="hover-profile-field last">
      <span className="hover-profile-label">Roles</span>
      <span className="hover-profile-value">PD User, Super CC Admin</span>
    </div>
  </div>
)}

          </li>

          <li style={{cursor:"pointer"}}>
            <span className="header-logout-text"><svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
  <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
</svg>
{" "} Logout{" "} </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
export default Header;
