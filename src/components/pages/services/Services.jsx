import React from 'react';
import './services.css';

const Services = () => {
    return (
        <div className="services-page">
            <div className="services-header">
                <h1>Our Services</h1>
                <p>What we offer to our users</p>
            </div>

            <div className="services-container">
                
                <div className="service-card">
                    <p className='symbol'>🍲</p>
                    <h2>Daily Recipes</h2>
                    <p>Get fresh, healthy, and easy-to-cook recipe ideas every single day, tailored for all skill levels.</p>
                </div>

                <div className="service-card">
                    <p className='symbol'>👩‍🍳</p>
                    <h2>Cooking Tips</h2>
                    <p>Learn quick tricks, kitchen hacks, and pro techniques to improve your cooking speed and skills.</p>
                </div>

                <div className="service-card">
                    <p className='symbol'>🍱</p>
                    <h2>Meal Plans</h2>
                    <p>Customized weekly meal plans designed carefully to balance nutrition and match your personal diet goals.</p>
                </div>

                <div className="service-card">
                    <p className='symbol'>🥗</p>
                    <h2>Healthy Choices</h2>
                    <p>Discover lower-calorie and gluten-free swaps for your favorite cheat meals without losing the real taste.</p>
                </div>

                <div className="service-card">
                    <p className='symbol'>💬</p>
                    <h2>Community Support</h2>
                    <p>Connect with other food lovers, ask questions, share your own cooking experiments, and get expert advice.</p>
                </div>

                <div className="service-card">
                    <p className="symbol">🎓</p>
                    <h2>Cooking Classes</h2>
                    <p>Join our live interactive webinars and master culinary arts directly from experienced professional chefs.</p>
                </div>

            </div>

      <div className="trending-section">
        <h2 className="trending-title">🍳 Trending Recipes of the Week</h2>
        <p className="trending-subtitle">Our users most loved recipes of the week</p>
        
        <div className="recipes-grid">
          <div className="recipe-img-card">
            <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60" alt="Healthy Salad" />
            <div className="recipe-info">
              <h3>Avocado Salad</h3>
              <p>Fresh & Crunchy</p>
            </div>
          </div>

          <div className="recipe-img-card">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60" alt="Cheese Pizza" />
            <div className="recipe-info">
              <h3>Italian Pizza</h3>
              <p>Cheesy & Delicious</p>
            </div>
          </div>

          <div className="recipe-img-card">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60" alt="Healthy Bowl" />
            <div className="recipe-info">
              <h3>Vegan Buddha Bowl</h3>
              <p>Pure Nutrition</p>
            </div>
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
    );
};

export default Services;