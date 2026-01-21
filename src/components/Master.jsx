import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../components/styles.css";

function Master() {
  const [message, setMessage] = useState("");
  const location = useLocation(); 


  const handleBtnClick = () => {
    localStorage.clear();
    setMessage("");
    alert("LocalStorage cleared!");
  };

  return (
    <>
      <div className="head" backgroundColor="black">
        <Link to="/" state={{ course: message }}>Main</Link>
        <Link to="/home" state={{ course: message }}>Home</Link>
        <Link to="/about" state={{ course: message }}>About</Link>
        <Link to="/contact" state={{ course: message }}>Contact</Link>

        <h1>This is the main page u know!!!!</h1>
      </div>

      <input
        type="text"
        placeholder="Enter Message"
        style={{
          width: 400,
          height: 100,
          padding: 10,
          color: "blue",
          backgroundColor: "black",
          fontSize: 20,
          margin: 25,
          borderRadius: 5,
        }}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          localStorage.setItem("msg", e.target.value);
        }}
      />

      
      <button onClick={handleBtnClick} className="glass-btn">
        Clear LocalStorage
      </button>

     
      <p>{location.state?.course}</p>
    </>
  );
}

export default Master;
