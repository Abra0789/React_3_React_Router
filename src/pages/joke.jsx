import { useState, useEffect } from "react";
import Header from "../components/Header.jsx";

import { Link } from "react-router";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [changeJoke, setChangeJoke] = useState(false);

  useEffect(() => {
    async function getJokes() {
      try {
        setLoading(true);

        const res = await fetch(
          "https://official-joke-api.appspot.com/jokes/programming/random"
        );

        const data = await res.json();
        setJoke(data[0]);

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getJokes();
  }, [changeJoke]);

  //  STYLES
  const appStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #2e2f4f, #0f0f1a)",
    fontFamily: "system-ui, sans-serif",
  };

  const cardStyle = {
    width: "420px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(18px)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
    color: "#fff",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.12)",
    transition: "0.3s ease",
  };

  const setupStyle = {
    fontSize: "18px",
    fontWeight: "500",
    color: "#a8b6ff",
    marginBottom: "15px",
  };

  const punchStyle = {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "25px",
    color: "#ffffff",
    textShadow: "0 0 10px rgba(255,255,255,0.2)",
  };

  const buttonStyle = {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #6c7bff, #9aa8ff)",
    color: "#0f0f1a",
    fontWeight: "700",
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.5 : 1,
    boxShadow: "0 5px 15px rgba(108,123,255,0.4)",
    transition: "0.3s",
  };

  return (
    <> 

    

    <div style={appStyle}>
      <div style={cardStyle}>

        {loading ? (
          <h2 style={{ color: "#aaa" }}>Loading...</h2>
        ) : (
          <>
            <div style={setupStyle}>
              Setup: {joke?.setup}
            </div>

            <div style={punchStyle}>
              PunchLines: {joke?.punchline}
            </div>
          </>
        )}

        <button
          style={buttonStyle}
          onClick={() => setChangeJoke(!changeJoke)}
          disabled={loading}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)" )}
        >
          ✨ Change Joke
        </button>

      </div>
    </div> 

    </>
    
  );
}

export default App;