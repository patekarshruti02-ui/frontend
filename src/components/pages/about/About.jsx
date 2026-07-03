import React from 'react';
import './about.css';

const About = () => {
    return (
        <>
        <div className="about-page">
            <div className="about-header">
                <h1>About Us</h1>
                <p>Who we are and what we do</p>
            </div>

        <div className='about-container'>
            <div className='about-img'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu7zUtN6kW0RWV0xlHxKwgA_x7jZIk9rZTPu-EXkZFIw&s=10" alt="about" />
            </div>

            <div className="about-content">
                <section className="about-section">
                    <h2>Our Story</h2>
                    <p>We are passionate about bringing the best cooking recipes to your kitchen. Our mission is to make cooking fun, easy, and accessible for everyone, whether you are a beginner or a professional chef.</p>
                </section>

                <section className="about-section">
                    <h2>Why Choose TestNest?</h2>
                    <ul className="why-list">
                        <li>Easy Instructions: Simple step-by-step guidance.</li>
                        <li>Fresh Categories: From breakfast to quick desserts.</li>
                        <li>Tested Recipes: Tried and approved by food lovers.</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Our Vision</h2>
                    <p>To build a global community of food lovers who share their joy of cooking and explore diverse cultures through delicious plates.</p>
                </section>
            </div>
        </div>

        <div className="why-section">
  <h1>
    Why Choose Our <span>Food</span>
  </h1>

  <div className="why-container">

    <div className="why-card">
      <div className="icon">🍽️</div>
      <h3>Quality Food</h3>
      <p>
        Keep healthy food readily available. When you get hungry,
        you're more likely to eat healthy meals.
      </p>
    </div>

    <div className="why-card active">
      <div className="icon">🥣</div>
      <h3>Super Taste</h3>
      <p>
        Enjoy delicious recipes made with fresh ingredients and
        amazing flavors.
      </p>
    </div>

    <div className="why-card">
      <div className="icon">🚚</div>
      <h3>Fast Delivery</h3>
      <p>
        Get your favorite food delivered quickly and safely to
        your doorstep.
      </p>
    </div>

  </div>
</div>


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

export default About;