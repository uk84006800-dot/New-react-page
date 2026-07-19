import React from "react";
import "./Service.css";
import { FaGem, FaDesktop, FaCog } from "react-icons/fa";

function Services() {
    return (
        <section className="services">

            <h2>OUR SERVICES</h2>

            <div className="line"></div>

            <p className="heading-text">
                We craft digital, graphic and dimensional thinking, to create
                category leading brand experiences that have meaning and add
                value for our clients.
            </p>

            <div className="service-container">

                <div className="service-card">
                    <div className="icon">
                        <FaGem />
                    </div>

                    <h3>Digital Design</h3>

                    <p>
                        Some quick example text to build on the card title
                        and make up the bulk of the card's content.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">
                        <FaDesktop />
                    </div>

                    <h3>Unlimited Colors</h3>

                    <p>
                        Credibly brand standards compliant users without
                        extensible services.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">
                        <FaCog />
                    </div>

                    <h3>Strategy Solutions</h3>

                    <p>
                        Separated they live in Bookmarksgrove right at the coast
                        of the Semantics.
                    </p>
                </div>

            </div>

            <div className="btn-section">
                <button className="btn1">View Demo</button>
                <button className="btn2">More Info / Download</button>
            </div>

        </section>
    );
}

export default Services;