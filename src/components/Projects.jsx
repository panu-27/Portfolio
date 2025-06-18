const projects = [
  { title: "WhatsApp Clone", description: "A real-time chat app using MERN and Socket.io" },
  { title: "Uber Clone", description: "Cab booking app with Google Maps API integration" },
];

const Projects = () => {
  return (
    <div>
      <h2 >Projects</h2>
      <div >
        {projects.map((project, index) => (
          <div key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
