const Hero = () => (
  <div className="">
    <div className="flex-col justify-center items-center ml-5 sm:mx-[20%]">
      <h1 className="font-semibold text-4xl mb-5" >Pranav Zinjad</h1>
      <p  className="font-semibold mb-3 max-w-sm  sm:max-w-xl">
        A passionate full-stack developer and freelancer, dedicated to building innovative products and web applications while delivering high-quality, client-focused solutions.
      </p>
      <div className="flex gap-2" >
        <a href="/Pranav_Zinjad_Resume.pdf" download={true}><button className=" btn-primary text-black bg-white  border-[0.5px] border-black rounded-md p-[5px] text-[13px] hover:cursor-pointer" > Download Resume </button></a>
        <button className="btn-primary text-white bg-black border-[0.5px] border-white rounded-md p-[5px]  text-[13px] hover:cursor-pointer" > Chat with me </button>
      </div>
    </div>
  </div>
);

export default Hero;
