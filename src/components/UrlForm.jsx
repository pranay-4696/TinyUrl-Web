import React, { useState } from "react";
import { shortenUrl, getLongUrl } from "../services/api";

const UrlForm = ({ setShortUrl }) => {
  const [inputUrl, setInputUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!inputUrl) return setError("Please enter a URL");

    setLoading(true);

    try {
      if (inputUrl.startsWith("http")) {
        const res = await shortenUrl(inputUrl);
        setShortUrl(res.shortUrl);
      } else {
        const res = await getLongUrl(inputUrl);
        window.location.href = res.longUrl;
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
      setInputUrl("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        value={inputUrl}
        onChange={(e) => setInputUrl(e.target.value)}
        placeholder="Enter URL or Short Code"
        className="input"
      />
      <button type="submit" disabled={loading} className="btn">
        {loading ? "Processing..." : "Submit"}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default UrlForm;
