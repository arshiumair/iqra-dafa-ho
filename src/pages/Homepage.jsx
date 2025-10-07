import React from 'react';
import { Link } from 'react-router-dom';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">Smart Health</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
                Home
              </Link>
              <Link to="/patient/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                Patient Login
              </Link>
              <Link to="/doctor/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                Doctor Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Smart Health
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Connect with healthcare professionals and manage your appointments seamlessly. 
            Your health, our priority.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link 
              to="/patient/login" 
              className="btn-primary text-lg px-8 py-3 w-full sm:w-auto"
            >
              Login as Patient
            </Link>
            <Link 
              to="/doctor/login" 
              className="btn-secondary text-lg px-8 py-3 w-full sm:w-auto"
            >
              Login as Doctor
            </Link>
          </div>

          {/* New Patient Signup */}
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              New Patient?
            </h2>
            <p className="text-gray-600 mb-6">
              Create your account to start booking appointments with healthcare professionals.
            </p>
            <Link 
              to="/patient/signup" 
              className="btn-primary w-full text-center block"
            >
              Sign Up as Patient
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Smart Health</h3>
            <p className="text-gray-600 mb-4">
              Making healthcare accessible and convenient for everyone.
            </p>
            <div className="text-sm text-gray-500">
              <p>Contact: support@smarthealth.com | Phone: (555) 123-4567</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
