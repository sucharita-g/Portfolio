import AnchorLink from "react-anchor-link-smooth-scroll";
import profile_img from "../../assets/profile_img.png";
import "./Hero.css";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="Profile" />
      <h1>
        <span>I'm Sucharita</span> Frontend Developer & ML Enthusiast
      </h1>
      <p>Passionate about building responsive websites and exploring data-driven solutions.</p>
      <div className="hero-action">
        <div className="nav-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with Me
          </AnchorLink>
        </div>

        <div className="hero-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;
