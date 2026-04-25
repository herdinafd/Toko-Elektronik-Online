import notificationIcon from "../assets/notification.png";
import menuIcon from "../assets/menu.png";
import userIcon from "../assets/user.png";

export default function Navbar({ toggleSidebar }) {
  return (
    <div className="navbar">
      {/* MENU */}
      <div className="menu" onClick={toggleSidebar}>
        <img src={menuIcon} alt="menu" />
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        {/* NOTIFICATION */}
        <div className="notif">
          <img src={notificationIcon} alt="notif" />
          <span className="badge">3</span>
        </div>

        {/* PROFILE */}
        <div className="profile">
          <img src={userIcon} alt="user" />
          <span>Admin</span>
        </div>
      </div>
    </div>
  );
}