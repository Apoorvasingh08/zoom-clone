import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'
import { APP_NAME, APP_TAGLINE } from '../config/app'

export default function LandingPage() {

    const router = useNavigate();

    const joinAsGuest = () => {
        const guestRoom = `guest-${Math.random().toString(36).slice(2, 9)}`;
        router(`/${guestRoom}`);
    };

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>{APP_NAME}</h2>
                </div>
                <div className='navlist'>
                    <p onClick={joinAsGuest}>Join as Guest</p>
                    <p onClick={() => {
                        router("/auth")

                    }}>Register</p>
                    <div onClick={() => {
                        router("/auth")

                    }} role='button'>
                        <p>Login</p>
                    </div>
                </div>
            </nav>


            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "var(--accent)" }}>Connect</span> with anyone, anywhere</h1>

                    <p>{APP_TAGLINE}</p>
                    <div role='button'>
                        <Link to={"/auth"}>Get Started</Link>
                    </div>
                </div>
                <div>

                    <img src={`${process.env.PUBLIC_URL}/mobile.png`} alt="ConnectCall on mobile" />

                </div>
            </div>



        </div>
    )
}