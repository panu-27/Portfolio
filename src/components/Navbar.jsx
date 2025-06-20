import Image from "next/image";

const Navbar = () => {
  return (
    <div className="flex justify-between p-3  min-w-[80%] max-w-[90%] mx-auto bg-yellow-50 text-black rounded-3xl items-center sticky top-2 shadow-md z-50 ">

      <div className="sm:block">
        <Image src='/images/logo.jpg' alt="website logo" width={24} height={24}  className="rounded-full"/>
      </div>

      <div className="flex justify-center items-center gap-2 sm:mr-10">
        <p className="cursor-pointer hover:font-semibold transition">Home</p>
        <p className="cursor-pointer hover:font-semibold transition">Skills</p>
        <p className="cursor-pointer hover:font-semibold transition">Projects</p>
        {/* <p className="cursor-pointer hover:font-semibold transition">Experience</p> */}
        <p className="cursor-pointer hover:font-semibold transition">Contact</p>
      </div>

      <div className="cursor-pointer">
        <Image  src='/dark-mode-icon.svg' alt="Dark Mode Toggle" width={26} height={26} className="rounded-full"/>
      </div>
    </div>
  );
};

export default Navbar;
