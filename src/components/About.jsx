import { Link, useLocation } from "react-router-dom";
import{useState,useEffect} from "react"
import "../components/styles.css";

function About() {
  const location = useLocation();
  const course =
    location.state?.course || localStorage.getItem("course");

    useEffect(()=> {
        alert(localStorage.getItem("msg"));
     }, []);

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <h1>This is the about page u know!!!!</h1>

      {course && <p>Message: {course}</p>}
    </>
  );
}

export default About;
