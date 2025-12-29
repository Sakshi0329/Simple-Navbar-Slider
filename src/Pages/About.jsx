import React from 'react';
import styled from 'styled-components';
import aboutus from '../assets/aboutus.jpg';

// Styled Image Container with soft background color
const ImageWrapper = styled.div`
  background-color: #fff9e6; /* Soft pastel yellow – kid-friendly */
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
`;

// Styled Image
const StyledImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 400px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 768px) {
    max-height: 300px;
  }
`;

export const About = () => {
  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="text-primary">
          About <span className="text-dark">StarPip</span>
        </h1>
        <p className="lead text-muted">
          Your trusted partner for everything baby — from newborn essentials to toddler toys and parenting advice.
        </p>
      </div>

      {/* Section 1: Our Story & Vision */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <ImageWrapper>
            <StyledImage src={aboutus} alt="Happy baby with parent" />
          </ImageWrapper>
        </div>
        <div className="col-md-6 mt-4 mt-md-0">
          <h3 className="text-success">Our Story & Vision</h3>
          <p>
            At <strong>StarPip</strong>, we believe that parenting is a beautiful journey full of wonder and growth.
            Founded in 2025, we set out to create a one-stop destination for parents and caregivers looking for safe,
            high-quality baby products — all curated with love and care.
          </p>
          <p>
            Our vision is to support families by providing trusted products, expert advice, and a seamless shopping experience,
            helping every child take their first steps with confidence.
          </p>
        </div>
      </div>

      {/* Section 2: Our Products */}
      <div className="bg-light rounded p-4 shadow mb-5">
        <h4 className="text-info mb-4">What We Offer</h4>
        <div className="row text-center">
          {[
            { title: 'Baby Gear', text: 'Strollers, car seats & nursery essentials' },
            { title: 'Feeding', text: 'Bottles, breastfeeding & solid foods' },
            { title: 'Clothing', text: 'Soft, organic & cute outfits for every age' },
            { title: 'Toys & Books', text: 'Developmental toys & early learning books' },
          ].map((item, index) => (
            <div className="col-md-3 mb-3" key={index}>
              <div className="card border-0 shadow-sm h-100 p-3">
                <div className="card-body">
                  <h6 className="card-title">{item.title}</h6>
                  <p className="card-text">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Why Choose StarPip */}
      <div className="row text-center mb-5">
        {[
          { icon: '🚚', title: 'Fast & Reliable Delivery', desc: 'Across the country, right to your doorstep' },
          { icon: '💯', title: 'Quality Assurance', desc: 'Only trusted brands, tested for safety' },
          { icon: '💳', title: 'Secure Payments', desc: 'Multiple safe payment options' },
          { icon: '📞', title: '24/7 Customer Support', desc: 'We’re always here to help you' },
        ].map((item, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="p-3 bg-white shadow rounded h-100">
              <h6>{item.icon} {item.title}</h6>
              <p className="text-muted small">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Final Thank You */}
      <div className="text-center">
        <p className="text-muted fst-italic">
          Thank you for trusting <strong>StarPip</strong> — where every little step matters.
        </p>
      </div>
    </div>
  );
};