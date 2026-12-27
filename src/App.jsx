
import {
  Routes,
  Route,
  NavLink,
} from 'react-router';

const planets = [
  { id: 'mercury', name: 'Mercury', order: 1 },
  { id: 'venus', name: 'Venus', order: 2 },
  { id: 'mars', name: 'Mars', order: 3 },
  { id: 'jupiter', name: 'Jupiter', order: 4 },
];

function Home() {
  return <h1>Welcome to the planets</h1>;
}

function Planet({ planet }) {
  return (
    <div>
      <h1>{planet.name}</h1>
      <p>Order from the Sun: {planet.order}</p>
    </div>
  );
}

function NotFound() {
  return <h1>404: Page not found</h1>;
}

function App() {
  return (
    <div className="card">
      <nav>
        <NavLink to="/">Home</NavLink>

        {planets.map((planet) => (
          <NavLink
            key={planet.id}
            to={`/planets/${planet.id}`}
          >
            {planet.name}
          </NavLink>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        {planets.map((planet) => (
          <Route
            key={planet.id}
            path={`/planets/${planet.id}`}
            element={<Planet planet={planet} />}
          />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
