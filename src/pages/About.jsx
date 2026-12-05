const technologies = [
  ["React", "Reusable components and state management."],
  ["Vite", "Development server and production build tool."],
  ["React Router", "Client-side navigation between application pages."],
  ["Open-Meteo API", "Geocoding and current weather information."],
  ["Local Storage", "Saves the selected city and temperature unit."],
  ["CSS3", "Responsive layout for desktop and mobile screens."]
];

export default function About() {
  return (
    <section className="content-page">
      <p className="eyebrow">GET TO KNOW US</p>
      <h1>About <span>Weatherly.</span></h1>
      <p className="lead">Weatherly is a responsive, client-side weather application designed to make current weather information easy to access.</p>
      <h2>Our purpose</h2>
      <p>Users can select a city and view its current temperature, humidity and weather conditions. The application also remembers the user's city and preferred temperature unit.</p>
      <h2>Technology stack</h2>
      <div className="tech-grid">
        {technologies.map(([name, detail]) => <article className="tech-card" key={name}><h3>{name}</h3><p>{detail}</p></article>)}
      </div>
    </section>
  );
}