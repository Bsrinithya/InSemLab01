import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Nithya Bhimavarapu</h1>
        <p>Web Developer student at KLU</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Hi! I'm Nithya,I am a KL university student and passionate web developer focused on creating responsive,
          user-friendly websites and applications using modern web technologies.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>A personal portfolio built with React and CSS Grid.</p>
          </div>
          <div className="project-card">
            <h3>Weather App</h3>
            <p>Displays real-time weather using an external API.</p>
          </div>
          <div className="project-card">
            <h3>Todo List</h3>
            <p>A simple and elegant productivity app built with React Hooks.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Nithya Bhimavarapu | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;