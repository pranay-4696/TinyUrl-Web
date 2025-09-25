import React, { useState } from "react";
import UrlForm from "./components/UrlForm";
import UrlDisplay from "./components/UrlDisplay";

const App = () => {
  const [shortUrl, setShortUrl] = useState("");

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">TinyURL Shortener</h1>
        <UrlForm setShortUrl={setShortUrl} />
        {shortUrl && <UrlDisplay shortUrl={shortUrl} />}
      </div>
    </div>
  );
};

export default App;
