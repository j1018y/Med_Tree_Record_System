// src/pages/ContactUs.jsx
import React from 'react';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-base-200 p-8">
      <h1 className="text-3xl font-bold mb-6">聯絡我們</h1>
      <p className="mb-2 text-[1.2rem]">
        <strong>Email:</strong>{' '}
        <a href="mailto:support@familytree.com" className="text-accent">
            bo.yo@ecp.boyo.org.tw
        </a>
      </p>
      <p className="mb-2 text-[1.2rem]">
        <strong>Phone:</strong>{' '}
        <a href="tel:+1234567890" className="text-accent">
          03-5104518
        </a>
      </p>
      <p className="mb-2 text-[1.2rem]">
        <strong>Address: </strong> 
        <a href="	www.boyo.org.tw/boyo/index.php" className="text-accent ">
           310014新竹縣竹東鎮中豐路2段351號2樓
        </a>
      </p>
    </div>
  );
};

export default ContactUs;
