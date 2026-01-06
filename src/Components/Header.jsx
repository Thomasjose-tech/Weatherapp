import React from "react";
import wsaLogo from "../assets/images/wsa-logo.svg";

const Header = () => {
  return (
    <div className="header">
      <img src={wsaLogo} alt="logo" width={183} height={63} />
      <p className="header-text">weather</p>
    </div>
  );
};

export default Header;
