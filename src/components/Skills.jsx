const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "TypeScript"];

const Skills = () => {
  return (
    <div>
      <h2>Skills</h2>
      <div>
        {skills.map((skill, index) => (
          <span key={index}>
            {skill}
          </span>
        ))}
      </div>
   </div>
  );
};

export default Skills;
