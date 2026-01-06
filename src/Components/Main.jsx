import React from "react";
import Header from "./Header";
import DefaultScreen from "./DefaultScreen";
import SearchResult from "./SearchResult";

const Main = () => {
  return (
    <div>
      <Header />
      <DefaultScreen />
      <SearchResult />
      <p className="copyright-text"> &copy; 2026 WSA,ALL Rights are reserved</p>
    </div>
  );
};

export default Main;
