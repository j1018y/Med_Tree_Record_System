import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col  items-center p-6 bg-base-200">
      {/* Page title */}
      <h1 className="text-2xl font-bold mb-4">About Family-Tree Recording System</h1>

      {/* Brief introduction */}
      <p className="max-w-2xl text-center text-gray-700 mb-8">
        Our Family Tree Recording System helps you effortlessly document
        your ancestry with precision and clarity. Track relationships,
        store photos and notes, and share your heritage with loved ones.
      </p>

    </div>
  );
};

export default About;
