const experiences = [
  { role: "Full Stack Intern", company: "Tech Company", period: "Jan 2024 - May 2024" },
];

const Experience = () => {
  return (
    <div>
      <h2>Experience</h2>
      <div>
        {experiences.map((exp, index) => (
          <div key={index}>
            <div>
                <h3>{exp.role}</h3>
                <p>{exp.company}</p>
            </div>
            <p >{exp.period}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
