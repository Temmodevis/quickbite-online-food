import React from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { GoogleLogin } from '@react-oauth/google'

const LoginPopup = ({ setShowLogin }) => {

  const { url, setToken } = React.useContext(StoreContext)
  const [currentState, setCurrentState] = React.useState("Login")
  const [showReset, setShowReset] = React.useState(false)
  const [data, setData] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [resetEmail, setResetEmail] = React.useState("")

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  const onLogin = async (event) => {
    event.preventDefault();

    if (currentState === "Sign Up" && data.password !== data.confirmPassword) {
      alert("Passwords do not match. Please make sure both passwords are the same.");
      return;
    }

    let newUrl = url;
    if (currentState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    try {
      const response = await axios.post(newUrl, data);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowLogin(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong. Please check that the backend is running.");
    }
  }

  const handleGoogleSuccess = async (response) => {
    try {
      const result = await axios.post(`${url}/api/user/google`, { credential: response.credential })
      if (!result.data.success) {
        alert(result.data.message)
        return
      }
      setToken(result.data.token)
      localStorage.setItem('token', result.data.token)
      if (result.data.name) localStorage.setItem('userName', result.data.name)
      setShowLogin(false)
    } catch (error) {
      console.log(error)
      alert('Google login failed. Please check that the backend is running.')
    }
  }

  const handlePasswordReset = () => {
    if (!resetEmail) {
      alert("Please enter your email address to reset your password.");
      return;
    }
    window.location.href = `mailto:Quickbite01@gmail.com?subject=Forgot%20Password&body=Hello,%20I%20need%20help%20resetting%20my%20password%20for%20${encodeURIComponent(resetEmail)}`
  }

  const switchMode = (mode) => {
    setShowReset(false)
    setCurrentState(mode)
    setData({ name: "", email: "", password: "", confirmPassword: "" })
  }

  return (
    <div className='login-popup'>
      <div className='login-popup-container'>
        <div className='login-popup-panel'>
          <div className='login-popup-left'>
            <img className='login-logo' src={assets.logo} alt='QuickBite' />
            <h2>{showReset ? 'Forgot your password?' : currentState === 'Login' ? 'Welcome back!' : 'Create your account'}</h2>
            <p>
              {showReset
                ? 'Enter your email below and we will help you reset your password.'
                : currentState === 'Login'
                  ? 'Login to continue ordering, track your deliveries, and manage your account.'
                  : 'Sign up to enjoy faster checkout, order history, and special offers.'}
            </p>
            {!showReset && (
              <>
                <div className='google-button'>
                  <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => alert('Google login was cancelled or failed.')} />
                </div>
                <div className='divider'><span>or use your email</span></div>
              </>
            )}
          </div>

          <div className='login-popup-right'>
            <div className='login-popup-title'>
              <h2>{showReset ? 'Reset password' : currentState}</h2>
              <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt='Close' />
            </div>

            {showReset ? (
              <div className='login-popup-form'>
                <input
                  type='email'
                  name='resetEmail'
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder='Email address'
                  required
                />
                <button type='button' className='primary-button' onClick={handlePasswordReset}>Send reset email</button>
                <p className='login-popup-switch'>Remembered your password? <span onClick={() => switchMode('Login')}>Login here</span></p>
              </div>
            ) : (
              <form onSubmit={onLogin} className='login-popup-form'>
                {currentState !== 'Login' && (
                  <input name='name' onChange={onChangeHandler} value={data.name} type='text' placeholder='Your name' required />
                )}
                <input name='email' onChange={onChangeHandler} value={data.email} type='email' placeholder='Email address' required />
                <input name='password' onChange={onChangeHandler} value={data.password} type='password' placeholder='Password' required />
                {currentState === 'Sign Up' && (
                  <input name='confirmPassword' onChange={onChangeHandler} value={data.confirmPassword} type='password' placeholder='Confirm password' required />
                )}
                <button type='submit' className='primary-button'>
                  {currentState === 'Sign Up' ? 'Create account' : 'Login'}
                </button>
                {currentState === 'Login' && (
                  <button type='button' className='forgot-link' onClick={() => setShowReset(true)}>Forgot password? Click here</button>
                )}
                <div className='login-popup-condition'>
                  <input type='checkbox' required />
                  <p>By continuing, I agree to the Terms of Service and Privacy Policy.</p>
                </div>
                <p className='login-popup-switch'>
                  {currentState === 'Login'
                    ? <>Don't have an account? <span onClick={() => switchMode('Sign Up')}>Create one</span></>
                    : <>Already have an account? <span onClick={() => switchMode('Login')}>Login here</span></>}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPopup
