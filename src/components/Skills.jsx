const skills = [
  "HTML", "CSS", "JavaScript",  "TypeScript", "React",
  "Next.js", "Node.js", "MongoDB", "Tailwind CSS" ,"Java" ,"C++"
];

const Skills = () => {
  return (
    <div className="bg-[#1a1a1a] w-full  md:max-w-[50%] rounded-xl shadow-md p-4  ">
      <h2 className="text-xl font-semibold mb-4 text-white">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span 
            key={index} 
            className="bg-[#0d0d0d] text-gray-300 px-3 py-1 rounded-md text-sm font-semibold"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;
