
function ProfileCard({
  image,
  name,
  role,
  bio,
  skills,
  online = false
}) {
  return (
    <div className="profile-card">
      <img src={image} alt={name} />

      <h2>
        {name} - {role}

        {online && (
          <span className="online-indicator"> Online</span>
        )}
      </h2>

      <p>{bio}</p>

      <p>Skills: {skills.join(", ")}</p>
    </div>
  );
}

// Box Component
function Box({ title, children }) {
  return (
    <section className="box">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

// Main App Component
function App() {
  return (
    <div className="App">
      <h1>Profile Cards</h1>

      <ProfileCard
        image="https://via.placeholder.com/150"
        name="John Doe"
        role="Frontend Developer"
        bio="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        skills={["JavaScript", "React", "CSS"]}
        online={true}
      />

      <ProfileCard
        image="https://via.placeholder.com/150"
        name="Jane Smith"
        role="Backend Developer"
        bio="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        skills={["Node.js", "NestJS", "MongoDB"]}
      />

      <Box title="About Us">
        <p>Welcome to our profile cards!</p>
      </Box>
    </div>
  );
}

export default App;
