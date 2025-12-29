import React from 'react';

export const Services = () => {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Our E-commerce Services</h2>

      <div className="row gy-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Product Management</h5>
              <p className="card-text">
                Easily add, update, and categorize your products with an intuitive dashboard and bulk import/export options.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Secure Checkout</h5>
              <p className="card-text">
                Our platform ensures a secure and seamless checkout process with multiple payment gateways and fraud protection.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Customer Accounts</h5>
              <p className="card-text">
                Registered users can track orders, save favorites, and receive personalized recommendations and offers.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order Management</h5>
              <p className="card-text">
                View, manage, and fulfill customer orders efficiently with real-time status updates and inventory syncing.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Analytics & Reporting</h5>
              <p className="card-text">
                Gain insights into your sales, customer behavior, and product performance with our powerful analytics tools.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Marketing Tools</h5>
              <p className="card-text">
                Boost sales with built-in email campaigns, promo codes, social sharing, and SEO-optimized product pages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};