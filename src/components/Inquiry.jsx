'use client';

import React, { useState } from 'react';
import { Send, ChevronDown, Mail, MapPin, Briefcase } from 'lucide-react';

const Inquiry = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        type: 'Project Inquiry',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const subject = encodeURIComponent(`Inquiry: ${formData.type} from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Mobile: ${formData.mobile}\n` +
            `Inquiry Type: ${formData.type}\n\n` +
            `Message:\n${formData.message}`
        );

        const mailtoLink = `mailto:contact@pranavzinjad.in?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;

        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({ name: '', email: '', mobile: '', type: 'Project Inquiry', message: '' });
        }, 1000);
    };

    // Sleek input classes mapping to your theme variables
    const inputClasses = "w-full bg-transparent text-text-primary border-[0.5px] border-btn-secondary-border rounded-md p-[8px] text-[13px] focus:outline-none focus:border-btn-primary-border transition-colors placeholder:text-hero-text/40";
    const labelClasses = "block text-[12px] text-hero-text mb-1.5 font-medium";

    return (
        // Added px-4 for mobile padding, removed on md and above to align with your other components
        <div className="w-full mt-16 px-4 md:px-0 flex flex-col md:flex-row gap-10 md:gap-16 items-start">

            {/* LEFT SIDE: Connect Info (Now visible on mobile, stacks on top) */}
            <div className="flex flex-col w-full md:w-[40%] mt-2">
                <h2 className="font-semibold text-2xl md:text-3xl text-hero-heading mb-4">Let's Connect</h2>
                <p className="text-[14px] leading-6 text-hero-text mb-8">
                    I'm currently available for freelance work and open to new opportunities.
                    Whether you have a question, a project idea, or just want to say hi, feel free to drop a message!
                </p>

                <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3 text-hero-text hover:text-hero-heading transition-colors">
                        <Mail className="w-4 h-4 opacity-80" />
                        <a href="mailto:contact@pranavzinjad.in" className="text-[13px] font-medium">
                            contact@pranavzinjad.in
                        </a>
                    </div>
                    <div className="flex items-center gap-3 text-hero-text">
                        <MapPin className="w-4 h-4 opacity-80" />
                        <span className="text-[13px] font-medium">Pune, Maharashtra, India</span>
                    </div>
                    <div className="flex items-center gap-3 text-hero-text">
                        <Briefcase className="w-4 h-4 opacity-80" />
                        <span className="text-[13px] font-medium">Available for Freelance</span>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE: Form */}
            <div className="w-full md:w-[60%]">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {/* Name Field */}
                    <div>
                        <label className={labelClasses}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className={inputClasses}
                        />
                    </div>

                    {/* Email Field */}
                    <div>
                        <label className={labelClasses}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className={inputClasses}
                        />
                    </div>

                    {/* Mobile Field */}
                    <div>
                        <label className={labelClasses}>Contact Number</label>
                        <input
                            type="tel"
                            name="mobile"
                            required
                            value={formData.mobile}
                            onChange={handleChange}
                            placeholder="Enter your number"
                            className={inputClasses}
                        />
                    </div>

                    {/* Inquiry Type Dropdown */}
                    <div>
                        <label className={labelClasses}>Inquiry Type</label>
                        <div className="relative">
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className={`${inputClasses} appearance-none cursor-pointer pr-8`}
                            >
                                <option value="Project Inquiry">Project Inquiry</option>
                                <option value="Collaboration">Collaboration</option>
                                <option value="General Discussion">General Discussion</option>
                                <option value="Hire Me">Freelance/Hire Me</option>
                                <option value="Other">Other</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-hero-text/50 pointer-events-none" />
                        </div>
                    </div>

                    {/* Message Field */}
                    <div>
                        <label className={labelClasses}>Your Message</label>
                        <textarea
                            name="message"
                            required
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell me about your project..."
                            className={`${inputClasses} resize-none`}
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="mt-2 flex md:justify-end">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="
                bg-btn-primary-bg text-btn-primary-text border-[0.5px] border-btn-primary-border
                rounded-md px-6 py-[8px] text-[13px] hover:cursor-pointer
                transition-colors duration-300 disabled:opacity-50 
                flex items-center justify-center gap-2 w-full sm:w-auto
              "
                        >
                            {isSubmitting ? (
                                <div className="w-3.5 h-3.5 border-[1.5px] border-btn-primary-text/30 border-t-btn-primary-text rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Send className="w-3.5 h-3.5" />
                                    <span>Send Message</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

        </div>
    );
};

export default Inquiry;