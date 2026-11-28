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
        <p className="m-0 text-xs text-text-muted">
          Contribution graph unavailable offline. View activity directly on{" "}
          <a
            href="https://github.com/siddharthghode"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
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
    <div className="mt-6 p-5 rounded-lg border border-border-subtle bg-surface-card shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-primary text-[18px]"
            aria-hidden="true"
          >
            calendar_month
          </span>
          <h3 className="text-sm font-semibold text-text-primary m-0">
            GitHub Contribution Activity
          </h3>
        </div>
        <a
          className="font-mono text-xs text-primary hover:underline"
          href="https://github.com/siddharthghode"
          rel="noopener noreferrer"
          target="_blank"
        >
          @siddharthghode
        </a>
      </div>

      <CalendarErrorBoundary>
        <div className="overflow-x-auto pb-2 text-text-muted">
          <GitHubCalendar
            username="siddharthghode"
            blockSize={12}
            blockMargin={4}
            fontSize={12}
            theme={{
              level0: "#F3F4F6",
              level1: "#EDE9FE",
              level2: "#C4B5FD",
              level3: "#8B5CF6",
              level4: "#7456D8",
            }}
          />
        </div>
      </CalendarErrorBoundary>
    </div>
  );
}

export default Github;
