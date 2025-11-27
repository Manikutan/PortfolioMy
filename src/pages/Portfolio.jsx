import React, { useState } from 'react';
import { Button, Card, Collapse, Row, Col, Container } from 'react-bootstrap';
import { FaChevronDown } from 'react-icons/fa';
import Fade from 'react-bootstrap/Fade';

function Portfolio() {
    const [open, setOpen] = useState(false);
    const [educopen, setEduopen] = useState(false);

    const skills = [
        { name: "React", color: "#D0E7FF", icon: "⚛️" },
        { name: "Node.js", color: "#DFFFD6", icon: "🟢" },
        { name: "Express.js", color: "#F0F0F0", icon: "🖧" },
        { name: "MongoDB", color: "#E0FFE0", icon: "🍃" },
        { name: "Angular", color: "#FFD6D6", icon: "🅰️" },
        { name: "HTML5", color: "#FFF0D6", icon: "📄" },
        { name: "CSS3", color: "#D6E0FF", icon: "🎨" },
        { name: "Firebase", color: "#FFF4B2", icon: "🔥" }
    ];

    return (
        <>
            {/* About Me */}
            <div
                className="about d-flex justify-content-center align-items-center text-center"
                style={{
                    minHeight: "680px",
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://images.unsplash.com/photo-1522199710521-72d69614c702')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    padding: "20px"
                }}
            >
                <div
                    className="p-4 rounded shadow-lg"
                    style={{
                        maxWidth: "850px",
                        background: "rgba(255, 255, 255, 0.9)",
                        backdropFilter: "blur(6px)",
                        border: "1px solid rgba(200,200,200,0.3)"
                    }}
                >
                    <h1 className="fw-bold display-5 mb-3" style={{ color: "#4169E1" }}>
                        Hi, I'm Manikandan S
                    </h1>

                    <h4 className="fw-light lh-lg" style={{ color: "#333" }}>
                        A passionate Web Developer who loves building clean, responsive, and user-friendly
                        web applications. I focus on writing maintainable code, improving UI/UX, and creating
                        seamless digital experiences. I enjoy learning new technologies, solving real-world
                        problems, and crafting apps that make life easier.
                    </h4>
                </div>
            </div>

            {/* Skills */}
            <section className="skills py-5" style={{ background: "#F5F7FA" }}>
                <Container>
                    <div className="d-flex align-items-center justify-content-center mb-4">
                        <h2 className="me-3 mb-0" style={{ color: "#4169E1" }}>My Skills</h2>
                        <Button
                            variant="outline-primary"
                            onClick={() => setOpen(!open)}
                            aria-controls="skills-collapse-text"
                            aria-expanded={open}
                            style={{ borderColor: "#4169E1", color: "#4169E1" }}
                        >
                            <FaChevronDown />
                        </Button>
                    </div>

                    <Collapse in={open}>
                        <div id="skills-collapse-text" style={{ padding: "30px", borderRadius: "15px" }}>
                            <Row className="justify-content-center">
                                {skills.map((skill, index) => (
                                    <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4 d-flex justify-content-center">
                                        <Card
                                            body
                                            className="text-center shadow-sm"
                                            style={{
                                                width: "180px",
                                                padding: "20px",
                                                borderRadius: "15px",
                                                background: skill.color,
                                                border: "1px solid rgba(0,0,0,0.05)",
                                                transition: "0.3s",
                                                color: "#333",
                                                cursor: "pointer"
                                            }}
                                        >
                                            <div style={{ fontSize: "3rem", marginBottom: "10px" }}>{skill.icon}</div>
                                            <h5 className="fw-bold">{skill.name}</h5>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </div>
                    </Collapse>
                </Container>
            </section>

            {/* Projects */}
            <section className="projects text-center py-5" style={{ background: "#FFFFFF" }}>
                <h2 className="mb-4" style={{ color: "#4169E1" }}>Projects</h2>
            </section>

            {/* Education */}
            <section className="education py-5" style={{ background: "#F0F2F5" }}>
                <Container>
                    <div className="d-flex align-items-center justify-content-center mb-4">
                        <h2 className="me-3 mb-0" style={{ color: "#4169E1" }}>Education</h2>
                        <Button
                            onClick={() => setEduopen(!educopen)}
                            aria-controls="education-fade-text"
                            aria-expanded={educopen}
                            variant="outline-primary"
                            style={{ borderColor: "#4169E1", color: "#4169E1" }}
                        >
                            Graduation <FaChevronDown />
                        </Button>
                    </div>

                    <Fade in={educopen}>
                        <div
                            id="education-fade-text"
                            style={{
                                background: "#E8F0FF",
                                color: "#333",
                                padding: "20px",
                                borderRadius: "15px",
                                maxWidth: "700px",
                                margin: "0 auto",
                                textAlign: "center",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                            }}
                        >
                            <p className="mb-0">
                                Bachelor of Computer Applications | 2022-2025
                            </p>
                            <p className="mb-0">
                                Baselios Poulose II Catholicos College, Piravom | Mahatma Gandhi
                                University, Kerala
                            </p>
                        </div>
                    </Fade>
                </Container>
            </section>

            {/* Experience */}
            <section className="experience text-center py-5" style={{ background: "#FFFFFF" }}>
                <div className="container">
                    <h2 className="mb-4" style={{ color: "#4169E1" }}>Experience</h2>
                    <div className="row align-items-center">
                        <div className="col-md-7 text-start">
                            <h3 style={{ color: "#333" }}>6 Month Internship</h3>
                            <h4 style={{ color: "#555" }}>Luminar Technolab | Jul 2025 - Jan 2026</h4>
                            <p style={{ color: "#444" }}>
                                This comprehensive 6-month internship provides hands-on training in the MERN stack
                                (MongoDB, Express.js, React.js, Node.js). Participants gain practical experience by
                                working on two main projects: one fully developed using the MERN stack and another
                                leveraging MERN stack concepts. The program emphasizes real-world application
                                development, covering front-end and back-end integration, database management, API
                                creation, and deployment, preparing interns for professional roles in full-stack web
                                development.
                            </p>
                        </div>
                        <div className="col-md-5 text-center">
                            <img
                                src="https://d3eqn3hw2x95rk.cloudfront.net/logo/logo_wide_2.png"
                                alt="Luminar Technolab Logo"
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="contact text-center py-5" style={{ background: "#F5F7FA" }}>
                <div className="container d-flex flex-column align-items-center">
                    <h2 className="mb-4" style={{ color: "#4169E1" }}>Contact</h2>
                    <p className="mb-2">
                        Email: <a href="mailto:Manikandansathyan02@gmail.com" className="text-decoration-none" style={{ color: "#4169E1" }}>Manikandansathyan02@gmail.com</a>
                    </p>
                    <p className="mb-2">
                        Mobile: <a href="tel:+9188845821" className="text-decoration-none" style={{ color: "#4169E1" }}>+91 91888 45821</a> |
                        <a href="tel:+9744609672" className="text-decoration-none" style={{ color: "#4169E1" }}> +91 97446 09672</a>
                    </p>
                    <p className="mb-2">
                        LinkedIn: <a href="https://www.linkedin.com/in/manikandan-sathyan" target="_blank" rel="noopener noreferrer" className="text-decoration-none" style={{ color: "#4169E1" }}>Manikandan Sathyan</a>
                    </p>
                    <p className="mb-2">
                        GitHub: <a href="https://github.com/Manikutan" target="_blank" rel="noopener noreferrer" className="text-decoration-none" style={{ color: "#4169E1" }}>Manikandan S</a>
                    </p>
                </div>
            </section>
        </>
    );
}

export default Portfolio;
