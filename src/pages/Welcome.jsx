
import React from 'react'
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';

function Welcome() {
    return (
        <>
            <div
                style={{
                    height: "100vh",
                    color: "black",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <h1 style={{ fontSize: "3rem" }}>Hi, I'm Manikandan</h1>

                <h3 style={{ marginTop: "10px", fontSize: "1.5rem" }}>
                    <Typewriter
                        options={{
                            strings: ["MEARN Stack Developer", "React Developer"],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h3>



                <Link to={"/portfolio"}>
                    <Button variant="primary" style={{ marginTop: "20px" }}>
                        View Portfolio
                    </Button>
                </Link>
            </div>
        </>
    );
}

export default Welcome;
