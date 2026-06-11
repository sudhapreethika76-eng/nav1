import { useState } from "react";
import {
  FaThLarge,
  FaTimes,
  FaHome,
  FaUser,
  FaEnvelope,
  FaCog,
} from "react-icons/fa";

import "../assets/style/Navbar.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  const menuItems = [
    { icon: <FaHome />, text: "Home" },
    { icon: <FaUser />, text: "About" },
    { icon: <FaEnvelope />, text: "Contact" },
    { icon: <FaCog />, text: "Settings" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
          <div className="page-section" key="home">
            <h3>HOME</h3>
            
          </div>
        );
      case "About":
        return (
          <div className="page-section" key="about">
            <h3>ABOUT</h3>
            
          </div>
        );
      case "Contact":
        return (
          <div className="page-section" key="contact">
            <h3>CONTACT</h3>
           
          </div>
        );
      case "Settings":
        return (
          <div className="page-section" key="settings">
            <h3>SETTINGS</h3>
            
          </div>
        );
      default:
       
    }
  };

  return (
    <div className="container">
    
      <button
        className="menu-btn"
        onClick={() => setOpen(true)}
      >
        <FaThLarge />
      </button>

      
      <div className={`sidebar ${open ? "active" : ""}`}>
        
        <button className="sidebar-close-btn" onClick={() => setOpen(false)}>
          <FaTimes />
        </button>
        <ul>
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={activeTab === item.text ? "active" : ""}
              onClick={() => {
                setActiveTab(item.text);
              }}
            >
              {item.icon}
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Content */}
      <div className={`content ${open ? "shift" : ""}`}>
        {renderContent()}
      </div>
    </div>
  );
}