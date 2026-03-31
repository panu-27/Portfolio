'use client'
const Hero = () => (
  <div className="">
    <div
      className="
        flex-col items-start justify-between sm:max-w-[60%]  px-1 w-full
        text-text-primary
      "
    >
      <h1 className="font-semibold text-4xl text-hero-heading">Pranav Zinjad</h1>
      <p className="font-semibold mt-4 leading-7 w-full text-hero-text">
        A passionate <b>full-stack developer</b> and <b>freelancer</b>, dedicated to building innovative products and web applications while delivering high-quality, client-focused solutions.
      </p>
      <div className="flex gap-2 flex-row items-center justify-between h-[64px] w-full">
        <div className="mt-4 items-center flex flex-wrap gap-2">
          <a href="/files/Pranav_Zinjad_Resume.pdf" download="Pranav_Zinjad_Resume.pdf">
            <button
              className="
                btn-primary
                bg-btn-primary-bg text-btn-primary-text border-[0.5px] border-btn-primary-border
                rounded-md p-[6px] text-[13px] hover:cursor-pointer
                transition-colors duration-300
              "
            >
              Resume Portfolio
            </button>
          </a>
          <button
            className="
              btn-primary
              bg-btn-secondary-bg text-btn-secondary-text border-[0.5px] border-btn-secondary-border
              rounded-md p-[6px] text-[13px] hover:cursor-pointer
              transition-colors duration-300
            "
          >
            💬 Chat with me
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Hero;