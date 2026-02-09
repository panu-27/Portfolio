'use client';

import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import BussinessCard from '@/components/BussinessCard';
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
  };

  return (
    <div className="w-full mt-[64px] border border-white/10 bg-black overflow-hidden rounded-xl shadow-2xl">
      <div className="flex flex-col md:flex-row">
        
        {/* LEFT SIDE: INTEGRATED BUSINESS CARD */}
        <BussinessCard/>

        {/* RIGHT SIDE: THE INPUT FIELDS */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-project-card-bg transition-colors duration-300">
  <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold mb-10 text-projects-heading/60">
    Contact Form
  </h2>

  <form onSubmit={handleSubmit} className="flex flex-col gap-8">
    <div className="relative group">
      <input
        type="text"
        name="name"
        required
        value={formData.name}
        onChange={handleChange}
        placeholder="NAME"
        className="w-full py-2 bg-transparent text-text-primary text-[11px] tracking-[0.2em] border-b border-text-primary/20 focus:outline-none focus:border-projects-heading transition-all placeholder:text-text-primary/20"
      />
    </div>

    <div className="relative group">
      <input
        type="email"
        name="email"
        required
        value={formData.email}
        onChange={handleChange}
        placeholder="EMAIL"
        className="w-full py-2 bg-transparent text-text-primary text-[11px] tracking-[0.2em] border-b border-text-primary/20 focus:outline-none focus:border-projects-heading transition-all placeholder:text-text-primary/20"
      />
    </div>

    <div className="relative group">
      <textarea
        name="message"
        required
        rows="3"
        value={formData.message}
        onChange={handleChange}
        placeholder="MESSAGE"
        className="w-full py-2 bg-transparent text-text-primary text-[11px] tracking-[0.2em] border-b border-text-primary/20 focus:outline-none focus:border-projects-heading transition-all resize-none placeholder:text-text-primary/20"
      />
    </div>

    <button
      type="submit"
      className="mt-4 w-full bg-projects-heading text-black text-[10px] uppercase tracking-[0.4em] font-bold py-4 border border-projects-heading hover:bg-transparent hover:text-projects-heading transition-all duration-500 active:scale-95 shadow-lg"
    >
      Send Message
    </button>
  </form>
</div>
      </div>
    </div>
  );
};

export default ContactForm;