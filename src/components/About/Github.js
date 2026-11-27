import React from "react";
import GitHubCalendar from "react-github-calendar";

class CalendarErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-muted)" }}>
          Contribution graph unavailable offline. View activity directly on{" "}
          <a
            href="https://github.com/siddharthghode"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--accent-light)" }}
          >
            github.com/siddharthghode
          </a>
          .
        </p>
      );
    }
    return this.props.children;
  }
}

function Github() {
  return (
    <div className="github-cal-card">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--text-primary)",
          }}
        >
          GitHub Contribution Activity
        </h3>
        <a
          href="https://github.com/siddharthghode"
          target="_blank"
          rel="noopener noreferrer"
          className="mono"
          style={{ fontSize: "0.8rem", color: "var(--accent-light)" }}
        >
          @siddharthghode
        </a>
      </div>

      <CalendarErrorBoundary>
        <div style={{ color: "var(--text-secondary)" }}>
          <GitHubCalendar
            username="siddharthghode"
            blockSize={13}
            blockMargin={4}
            fontSize={13}
            theme={{
              level0: "#18181b",
              level1: "#3b2369",
              level2: "#5b21b6",
              level3: "#7c3aed",
              level4: "#a78bfa",
            }}
          />
        </div>
      </CalendarErrorBoundary>
    </div>
  );
}

export default Github;
