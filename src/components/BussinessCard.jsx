'use client';
import { QRCodeSVG } from 'qrcode.react';
import {Mail , Globe , MapPin , Phone} from "lucide-react"

const BusinessCard = () => {
  return (
    <div className="w-full md:w-1/2 p-10 bg-gray-300 text-black flex flex-col justify-between min-h-[450px] shadow-2xl border border-black/5 relative overflow-hidden group">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.07] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-black/[0.06] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />

      <div className="absolute top-0 left-0 w-32 h-32 bg-black/[0.2] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />

      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-black/[0.09] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />

      {/* Top Section */}
      <div className="flex flex-col justify-start gap-6 items-start z-10">
        <div>
          <h1 className="text-3xl font-black leading-[0.9] tracking-tighter uppercase mb-1">
            Pranav_Zinjad
          </h1>
          <div className="h-1 w-12 bg-black mb-2" />
          <p className="text-sm font-medium tracking-widest uppercase opacity-60">
            Software Engineer
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="flex gap-4 text-[10px] leading-relaxed tracking-[0.1em] uppercase">
          <div className="flex flex-col font-black text-black/40 text-right">
           
    
    
    
          </div>
          <div className="flex flex-col gap-2 font-medium text-black">
            <div className='flex gap-4 items-center justify-start'> <Phone size={12} strokeWidth={2.5} /> +91 89564 56522</div>
            <div className='flex gap-4 items-center '><Mail size={12} strokeWidth={2.5} /> pranavzinjad27@gmail.com</div>
            <div className='flex gap-4 items-center '><Globe size={12} strokeWidth={2.5} /> pranavzinjad.in</div>
            <div className='flex gap-4 items-center '><MapPin size={12} strokeWidth={2.5} /> Junnar, Pune</div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-end z-10">
        {/* QR Code with custom styling */}
        <div className="relative group/qr">
          <div className="absolute -inset-2 border border-black/5 rounded-sm opacity-0 group-hover/qr:opacity-100 transition-opacity" />
          <QRCodeSVG 
            value="https://pranavzinjad.in" 
            size={65} 
            level="M" // Medium level is better for small physical prints
            bgColor={"#ffffff"}
            fgColor={"#000000"}
          />
        </div>

        {/* Branding Area */}
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-2">
            <div 
              className="w-10 h-8 bg-black hover:bg-black/80 transition-colors" 
              style={{ clipPath: 'polygon(0% 0%, 20% 0%, 50% 40%, 80% 0%, 100% 0%, 100% 100%, 80% 100%, 80% 30%, 50% 70%, 20% 30%, 20% 100%, 0% 100%)' }}
              title="PZ Logo"
            />
            <div className="text-[9px] font-black uppercase leading-none tracking-[0.3em] border-l border-black pl-2 py-1">
              <p>Digital</p>
              <p>Presence</p>
              <p className="opacity-40">since @2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;