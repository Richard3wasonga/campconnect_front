
import React, { useState } from 'react'
import { Link } from 'react-router'
import logo from '../assets/campus-connect-logo.png'
import auth from '../assets/auth.svg'

const Login = () => {
    const [isRegistering, setIsRegistering] = useState(false)
    const [showLoginPassword, setShowLoginPassword] = useState(false)
    const [showRegisterPassword, setShowRegisterPassword] = useState(false)

    const handleLogin = (e) => {
        e.preventDefault()
    }

    const handleRegister = (e) => {
        e.preventDefault()
    }

    return (
        <main className="auth-page">

            <div className={`auth-container ${isRegistering ? 'active' : ''}`}>

                <div className="form-container sign-up">
                    <form onSubmit={handleRegister}>

                        <img
                            src={logo}
                            alt="Campus Connect"
                            className="auth-logo"
                        />

                        <h1>Create account</h1>

                        <p className="form-subtitle">
                            Start your campus journey with us.
                        </p>

                        <div className="input-group">
                            <label htmlFor="register-name">Full name</label>
                            <input
                                id="register-name"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="register-email">University email</label>
                            <input
                                id="register-email"
                                type="email"
                                placeholder="student@university.ac.ke"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="register-password">Password</label>

                            <div className="password-wrapper">
                                <input
                                    id="register-password"
                                    type={showRegisterPassword ? 'text' : 'password'}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                                    aria-label={showRegisterPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showRegisterPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="auth-button">
                            Create account
                        </button>

                        <div className="sheerid-credit">
                            <span>Student verification powered by</span>
                            <strong>SheerID</strong>
                        </div>

                        <p className="mobile-switch">
                            Already have an account?

                            <button
                                type="button"
                                onClick={() => setIsRegistering(false)}
                            >
                                Sign in
                            </button>
                        </p>

                    </form>
                </div>


                <div className="form-container sign-in">
                    <form onSubmit={handleLogin}>

                        <img
                            src={logo}
                            alt="Campus Connect"
                            className="auth-logo"
                        />

                        <h1>Welcome back!</h1>

                        <p className="form-subtitle">
                            Sign in to reconnect with your campus.
                        </p>

                        <div className="input-group">
                            <label htmlFor="login-email">University email</label>

                            <input
                                id="login-email"
                                type="email"
                                placeholder="Enter your university email"
                                autoComplete="username"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="login-password">Password</label>

                            <div className="password-wrapper">
                                <input
                                    id="login-password"
                                    type={showLoginPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showLoginPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div className="forgot-password">
                            <Link to="/forgot-password">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" className="auth-button">
                            Sign in
                        </button>

                        <div className="form-footer">
                            <span>Exclusive to verified students</span>
                        </div>

                        <p className="mobile-switch">
                            Don't have an account?

                            <button
                                type="button"
                                onClick={() => setIsRegistering(true)}
                            >
                                Create account
                            </button>
                        </p>

                    </form>
                </div>



                <div className="toggle-container">

                    <div className="toggle">
                        <div className="toggle-panel toggle-left">

                            <img
                                src={auth}
                                alt=""
                                aria-hidden="true"
                                className="toggle-art toggle-art-left"
                            />

                            <img
                                src={logo}
                                alt="Campus Connect"
                                className="toggle-logo"
                            />

                            <h1>Welcome back!</h1>

                            <p>
                                Your campus community is waiting.
                                Sign in and stay connected.
                            </p>

                            <button
                                type="button"
                                className="toggle-button"
                                onClick={() => setIsRegistering(false)}
                            >
                                Sign in
                            </button>

                        </div>


                        <div className="toggle-panel toggle-right">

                            <img
                                src={auth}
                                alt=""
                                aria-hidden="true"
                                className="toggle-art toggle-art-right"
                            />

                            <img
                                src={logo}
                                alt="Campus Connect"
                                className="toggle-logo"
                            />

                            <h1>New to Campus Connect?</h1>

                            <p>
                                Your university life has more to offer.
                                Join your campus community today.
                            </p>

                            <button
                                type="button"
                                className="toggle-button"
                                onClick={() => setIsRegistering(true)}
                            >
                                Create account
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </main>
    )
}

export default Login
