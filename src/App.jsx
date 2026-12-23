function Header() {
  return <h1>my first components</h1>;
}

function Profile() {
  const name = "John Doe";  
  const skills = ["JavaScript", "React", "Node.js"];
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>knows {skills.join(", ")}</p>
      <p>best at {skills[0]}</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />

      <h1>Hello React</h1>
      <p>Welcome to my page</p>
      <Profile />
      <Profile />
    </>
  );
}

export default App;