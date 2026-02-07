import React from 'react';
import "./Resume.css";
const Resume = () => {
    return (
            <section className="resume scroll-mt-20 m-14 lg-flex justify-content-center align-items-center" id='resume'>
                <div className="resume-container">
                    <div className="row flex flex-col md:flex-row justify-between items-center">
                        <div className="edu-cont">
                            <h2 className="Experi-edu mb-8">Experiences</h2>
                            <div className="timeline">
                                <div className="timeline-wrapper">
                                    <div className="timeline-yr">
                                        <span>2025</span>
                                    </div>
                                    <div className="timeline-info">
                                        <h3><span>Full Stack Developer Intern<small>Utilized.</small></span></h3>
                                        <p>
                                        </p><li className="para">Develop <a href="https://www.codeandpixels.net/interactive-electronic-technical-manual-services-levels">IETM</a>
                                            (Classes I,II,III and IV) in accordance with the contract and naval
                                            requirements.
                                        </li>
                                        <li className="para">Maintain an efficient development process and workflow, which includes recognising
                                            and
                                            implementing
                                            improvements.</li>
                                        <li className="para">To construct the Desktop applications, I collaborated with various developers and
                                            designers.
                                        </li>
                                        <li className="para">Developed an application for a variety of browsers and addressed problems in order to
                                            ensure
                                            browser compatibility.</li>
                                        <li className="para">Worked with the team, helping them build out their markup and CSS. My specialty is
                                            large scale
                                            CSS, focusing on reusability and modularity.</li>
                                        <p></p>
                                    </div>
                                </div>
                                <div className="timeline-wrapper">
                                    <div className="timeline-yr">
                                        <span>2023</span>
                                    </div>
                                    <div className="timeline-info">
                                        <h3><span></span><small>Larsen &amp; Toubro Ltd. (Client Location)</small></h3>
                                        <p className="para">
                                        </p><li className="para">Implementing improvements.
                                            To construct the Desktop applications, I collaborated with various developers and designers.
                                            Developed an application for a variety of browsers and addressed problems in order to ensure browser
                                            compatibility.</li>
                                        <li className="para">Worked with the team, helping them build out their markup and CSS. My specialty is
                                            large scale
                                            CSS, focusing on reusability and modularity.</li>
                                        <p></p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="exp-cont">
                            <h2 className="Experi-edu mb-8 mt-8 mobile-mt-2">Educations</h2>

                            <div className="timeline">
                                <div className="timeline-wrapper">
                                    <div className="timeline-yr">
                                        <span>2020-24</span>
                                    </div>
                                    <div className="timeline-info">
                                        <h3><span>B.Tech Computer Science Enginerring</span><small>Udergarduate Degree Program</small></h3>
                                        <p className="para">I have Completed my 4 Years Undergraduate Degree with First class
                                            from <a href="https://sgm.edu.in/">ADCET(A++)</a>
                                        </p>
                                    </div>
                                </div>

                                <div className="timeline-wrapper">
                                    <div className="timeline-yr">
                                        <span>2024-25</span>
                                    </div>
                                    <div className="timeline-info">
                                        <h3><span>Full Stack Web Devolopment (MERN) Course</span></h3>
                                        <p className="para"> I have Completed 12 month Full Stack Web Development course from <a href="https://ecti.co.in/">The Skillians</a></p>
                                    </div>
                                </div>
                                <div className="timeline-wrapper">
                                    <div className="timeline-yr">
                                        <span>2025</span>
                                    </div>
                                    <div className="timeline-info">
                                        <h3>Fullstack Web Devolopment Course</h3>
                                        <p className="para"> To Learn New Technologies or gain Knowledge i am Currently learning new Courses.
                                            <a href="https://www.udemy.com/certificate/UC-528fb32c-2866-4c1d-9852-a026121f2f80/"> Udemy Full-Stack
                                                Web Development Bootcamp Course Comletion Certificate
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
    )
}

export default Resume
