import Image from 'next/image';

const experiences = [
  // {
  //   role: "Next JS Developer",
  //   company: "The Squirrel",
  //   period: "Nov 2024 – Present",
  //   logo: "/images/logo1.svg",
  // },
];

const Experience = () => {
  return (
    <div className="text-white bg-inherit  px-1 w-full flex  flex-col gap-8 mt-[64px]">
      <h2 className="text-2xl font-semibold ">Work Experience</h2>
      <div>
      {experiences.length === 0 ? (
        <p className="text-gray-400 text-sm">No Experiences Yet</p>
      ) : (
        experiences.map((exp, index) => (
          <div 
            key={index} 
            className="flex justify-between items-center  p-4 rounded-lg mb-4 hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 relative">
                <Image 
                  src={exp.logo} 
                  alt={`${exp.company} logo`} 
                  layout="fill" 
                  className="rounded-full object-cover" 
                />
              </div>
              <div>
                <h3 className="font-semibold text-[15px]">{exp.company}</h3>
                <p className="text-xs text-gray-400">{exp.role}</p>
              </div>
            </div>

            <div className="text-xs text-gray-400">
              {exp.period}
            </div>
          </div>
          
        ))
      )}
      </div>
    </div>
  );
};

export default Experience;
