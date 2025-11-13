import React from "react";
import './About.css';
import about from "../../assets/Logo.png";

const About: React.FC = () => {
    return (
        <section className="about" id="about">
            <div className="about-content">
                <div className="about-text">
                    <h2>About Us</h2>
                    <p>
                        Daily Goals Tracker helps you organize your day by creating different lists — like Work,
                        Personal, or Health — and adding specific goals within each list. You can mark goals as
                        complete, track your progress, and stay motivated to reach your daily objectives.
                    </p>
                    <p>
                        This app is designed to make daily organization simple and satisfying. Instead of
                        juggling multiple to-do tools, you can keep everything in one place and focus on
                        what matters most each day.
                    </p>
                    <ol>
                        <li>Create and manage multiple goal lists</li>
                        <li>Add or remove goals easily</li>
                        <li>Stay on one simple, interactive page</li>
                        <li>Works on desktop and mobile</li>
                    </ol>
                </div>
                <div className="about-image">
                    <img src={about} alt="Great Music LLM" />
                </div>
            </div>
        </section>
    );
}

export default About;