const Hero = () => (
  <div className="w-[820px]">
    <div className="flex-col items-start justify-between md:max-w-[550px] h-[204px] px-1 w-full">
      <h1 className="font-semibold text-4xl " >Pranav Zinjad</h1>
      <p  className="font-semibold mt-4 leading-7 w-full">
        A passionate full-stack developer and freelancer, dedicated to building innovative products and web applications while delivering high-quality, client-focused solutions.
      </p>
      <div className="flex gap-2 flex-row items-center justify-between h-[64px] w-full" >
        <div className="mt-4 items-center flex flex-wrap gap-2"><a href="/Pranav_Zinjad_Resume.pdf" download={true}><button className=" btn-primary text-black bg-white  border-[0.5px] border-black rounded-md p-[6px] text-[13px] hover:cursor-pointer" > Download Resume </button></a>
        <button className="btn-primary text-white bg-[#151518] border-[0.5px] border-white rounded-md p-[6px]  text-[13px] hover:cursor-pointer" >💬 Chat with me </button></div>
      </div>
    </div>
  </div>
);

export default Hero;
