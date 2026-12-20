export default function TutorialCard() {
  return (
    <a
      href="https://www.youtube.com/watch?v=5ZrPiJGZdRE"
      target="_blank"
      rel="noopener noreferrer"
      className="tutorial-card"
    >
      <div className="tutorial-icon">▶</div>

      <div className="tutorial-content">
        <span className="tutorial-label">GETTING STARTED</span>

        <h3>Learn how to use FastAPI Initializr</h3>

        <p>
          Watch a quick tutorial and discover how to generate
          your first FastAPI project.
        </p>

        <span className="tutorial-link">
          Watch tutorial <span>↗</span>
        </span>
      </div>

      <div className="tutorial-youtube">YouTube</div>
    </a>
  );
}
