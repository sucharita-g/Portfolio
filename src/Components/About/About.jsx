import about_profile from "../../assets/about_profile.png";
import theme_pattern from "../../assets/theme_pattern.svg";
import "./About.css";

const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={about_profile} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I'm a Computer Science student and frontend developer with skills
              in React, HTML, CSS, and JavaScript. I also explore data science
              and machine learning, building projects that solve real-world
              problems.
            </p>
            <p>
              My goal is to combine creativity with technology to create
              impactful solutions.
            </p>
          </div>

          <div className="about-skills">
            <div className="about-skill">
              <p>
                HTML, CSS and JavaScript <hr style={{ width: "50%" }}></hr>
              </p>
              <p>
                react.js <hr style={{ width: "70%" }}></hr>
              </p>
              <p>
                data science <hr style={{ width: "60%" }}></hr>
              </p>
              <p>
                machine learning<hr style={{ width: "50%" }}></hr>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>10+</h1>
          <p>Projects Completed</p>
        </div>

        <hr />

        <div className="about-achievement">
          <h1>1</h1>
          <p>Internship Experience</p>
        </div>

        <hr />

        <div className="about-achievement">
          <h1>4+</h1>
          <p>Certifications Earned</p>
        </div>
      </div>
    </div>
  );
};

export default About;
