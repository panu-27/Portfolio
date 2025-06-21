'use client'
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="flex justify-between items-center p-3 mt-16 rounded-xl ">
      <p className="text-sm text-gray-300">Copyright © 2025 Pranav Zinjad</p>
      <button className="bg-[#151517] p-2 rounded-md border border-white opacity-75 text-white flex items-center justify-center w-8 h-8">
        <Image width={24} height={24} src="/dark-mode-svg.svg" className="invert opacity-50" alt="theme toggle button" />
      </button>
    </footer>
  );
};

export default Footer;