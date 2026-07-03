import React from 'react';
import './home.css';

const Home = () => {
  return (
    <>
    <div className="home-container">
      <div className="hero-banner">
        <h1>Recipe Categories</h1>
        <p>Pick your favorite category.</p>
      </div>

      <div className="recipe-grid">
        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400" alt="Breakfast" />
          <h3>Breakfast</h3>
        </div>

        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400" alt="Salads" />
          <h3>Salads</h3>
        </div>

        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=400" alt="Appetizers" />
          <h3>Starters</h3>
        </div>

            <div className="recipe-card">
                <img src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400" alt="Desserts" />
                <h3>Desserts</h3>
            </div>

            <div className="recipe-card">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400" alt="Main Course" />
                <h3>Main Course</h3>
            </div>

            <div className="recipe-card">
                <img src="data:image/jpeg;base64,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" alt="Soups" />
                <h3>Soups</h3>
            </div>

            <div className="recipe-card">
                <img src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" alt="Drinks" />
                <h3>Drinks</h3>
            </div>

            <div className="recipe-card">
                <img src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400" alt="Snacks" />
                <h3>Snacks</h3>
            </div>        
        </div>
      </div>

      <div className="chef-special-banner">
        <div className="chef-special-image">
          <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80" alt="Smoked BBQ Ribs or Paneer Tikka" />
        </div>
        <div className="chef-special-content">
          <span className="badge">🔥 CHEF'S CHOICE</span>
          <h2>Sizzling Paneer Tikka & Grilled Veggies</h2>
          <p>
            Experience the perfect blend of rich Indian spices infused in fresh cottage cheese cubes, 
            slow-grilled to perfection with smoky bell peppers and onions. A healthy, protein-packed delight!
          </p>
          <button className="recipe-btn">View Full Recipe</button>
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
  </>
  );
};

export default Home;