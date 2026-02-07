import React from 'react'
import "./Softskills.css"
import { useEffect } from 'react';
const Softskills = () => {
    useEffect(() => {
        const circles = document.querySelectorAll(".circular-progress");

        circles.forEach(circle => {
        const percentage = circle.dataset.percentage;
        const color = circle.dataset.color;
        const valueText = circle.querySelector(".progress-value");

        let current = 0;
        const interval = setInterval(() => {
            if (current >= percentage) {
            clearInterval(interval);
            } else {
            current++;
            valueText.textContent = `${current}%`;
            circle.style.background =
                `conic-gradient(${color} ${current * 3.6}deg, #e6e6e6 0deg)`;
            }
        }, 20);
        });
    }, []);
    return (
        <section id='Soft_Skills' className="py-24 text-center px-6">
            <div className='main-sscontainer'>
                <h2 className="text-4xl font-bold text-800 mb-10">Soft_Skills</h2>
                <div className="skills-container">

                    <div className="circular-progress"
                        data-percentage="80"
                        data-skill="Communication"
                        data-color="#00ffff">
                        <span className="progress-value">0%</span>
                        <span className="skill-name">Communication</span>
                    </div>


                    <div className="circular-progress" data-percentage="80" data-skill="Teamwork" data-color="#ff6ec7">
                        <span className="progress-value">80%</span>
                        <span className="skill-name">Teamwork</span>
                    </div>

                    <div className="circular-progress" data-percentage="70" data-skill="Leadership" data-color="#00ff87">
                        <span className="progress-value">70%</span>
                        <span className="skill-name">Leadership</span>
                    </div>

                    <div className="circular-progress" data-percentage="90" data-skill="Creativity" data-color="#ff9f1a">
                        <span className="progress-value">90%</span>
                        <span className="skill-name">Creativity</span>
                    </div>
                </div>
                {/* <div className='sscontainer2'>ss2</div> */}
            </div>

        </section>

    )
}

export default Softskills
