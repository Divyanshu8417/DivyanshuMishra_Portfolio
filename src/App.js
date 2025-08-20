import "./App.css";

function App() {
  return (
    <div>
      {/* Header */}
      <header>
        <h1>Divyanshu Mishra</h1>
        <h3>Aspiring Data / Business Analyst</h3>
        <p>
          📧 Email: your.email@example.com | 🔗{" "}
          <a
            href="https://github.com/YourGitHubUsername"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>{" "}
          | 💼{" "}
          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </header>

      {/* About Section */}
      <section>
        <h2>About Me</h2>
        <p>
          I am an analyst passionate about turning data into actionable insights.
          Skilled in Python, SQL, Excel, and data visualization tools like Power
          BI and Tableau.
        </p>
      </section>

      {/* Skills Section */}
      <section>
        <h2>Skills</h2>
        <ul className="skills">
          <li>🐍 Python (Pandas, NumPy)</li>
          <li>🗄️ SQL</li>
          <li>📊 Power BI & Tableau</li>
          <li>📈 Excel (Advanced)</li>
          <li>📉 Data Analysis & Visualization</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section>
        <h2>Projects</h2>
        <div className="projects">
          <div className="card">
            <h3>📊 Sales Dashboard</h3>
            <p>Built an interactive Power BI dashboard to track KPIs.</p>
            <a
              href="https://github.com/YourGitHub/SalesDashboard"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </div>

          <div className="card">
            <h3>🐍 Python Data Cleaning</h3>
            <p>Automated cleaning of raw sales data using Pandas.</p>
            <a
              href="https://github.com/YourGitHub/DataCleaning"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </div>

          <div className="card">
            <h3>🗄️ SQL Analytics</h3>
            <p>Wrote queries to analyze customer churn from a telecom dataset.</p>
            <a
              href="https://github.com/YourGitHub/SQLAnalytics"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Divyanshu Mishra | Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
