import React from "react";
import "./UrlDisplay.css";

const UrlDisplay = ({ shortUrl }) => {
  return (
    <div className="url-display">
      <p>
        Your shortened URL:{" "}
        <a href={shortUrl} target="_blank" rel="noopener noreferrer">
          {shortUrl}
        </a>
      </p>
    </div>
  );
};

export default UrlDisplay;
