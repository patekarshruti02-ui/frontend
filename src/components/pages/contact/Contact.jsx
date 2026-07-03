import React from 'react';
import './contact.css'; 

const Form = () => {
  return (
    <>
    <div className="contact-page-container">
      <form action="" className="registerform">
        <h2>Contact Us</h2>
        
        <div className="formgroup">
          <label htmlFor="username">Enter username:</label>
          <input type="text" id="username" className="inputfield" placeholder="Enter Username:" />
        </div>

        <div className="formgroup">
          <label htmlFor="email">Enter Email ID:</label>
          <input type="email" id="email" className="inputfield" placeholder="Enter your Email ID:" />
        </div>

        <div className="formgroup">
          <label htmlFor="password">Enter Password:</label>
          <input type="password" id="password" className="inputfield" placeholder="Enter Password:" />
        </div>

        <div className="formgroup">
          <label htmlFor="confirm-password">Confirm-Password:</label>
          <input type="password" id="confirm-password" className="inputfield" placeholder="Confirm Password:" />
        </div>

        <div className="checkbox-group">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">Agree Terms and Conditions</label>
        </div>

        <button type="submit" className="submit-button">Submit</button>
      </form>  
    </div>
    <div>
                <footer className="simple-footer">
                <p className="footer-brand">TestNest Recipe Website</p>
                <div className="footer-links">
                    <a href="/">Home</a> | 
                    <a href="/about">About</a> | 
                    <a href="/contact">Contact</a>
                </div>
                <p className="footer-copy">&copy; 2026 TestNest. All Rights Reserved.</p>
            </footer>
      </div>
    
   </> 
  );
};

export default Form;