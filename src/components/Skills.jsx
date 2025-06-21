'use client'; 

const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React",
  "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Java", "C++"
];

const Skills = () => {
  return (
    <div
      className="
        bg-skill-card-bg text-text-primary
        border border-skill-card-border 
        w-[99%] md:max-w-[50%] rounded-xl p-4
        transition-colors duration-300
      "
    >
      <h2
        className="
          text-xl font-semibold mb-4 text-skill-card-heading 
        "
      >
        Skills
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="
              bg-skill-tag-bg text-skill-tag-text px-3 py-1 rounded-md text-sm font-semibold 
              transition-colors duration-300
            "
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;