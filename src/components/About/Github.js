import React from "react";
import GitHubCalendar from "react-github-calendar";
import { FaGithub } from "react-icons/fa";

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
        <p className="m-0 text-xs text-slate-600">
          Contribution graph unavailable offline. View activity directly on{" "}
          <a
            href="https://github.com/siddharthghode"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-700 hover:underline font-semibold"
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
    <div className="mt-8 glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-sky-500 to-violet-600" />
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <FaGithub size={17} className="text-slate-900" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900 m-0">
              GitHub Contribution Activity
            </h3>
          </div>
          <a
            className="font-mono text-xs text-violet-700 font-semibold hover:underline"
            href="https://github.com/siddharthghode"
            rel="noopener noreferrer"
            target="_blank"
          >
            @siddharthghode
          </a>
        </div>

        <CalendarErrorBoundary>
          <div className="overflow-x-auto pb-2 text-slate-600">
            <GitHubCalendar
              username="siddharthghode"
              blockSize={12}
              blockMargin={4}
              fontSize={12}
              theme={{
                level0: "#F1F5F9",
                level1: "#D1FAE5",
                level2: "#6EE7B7",
                level3: "#10B981",
                level4: "#059669",
              }}
            />
          </div>
        </CalendarErrorBoundary>
      </div>
    </div>
  );
}

export default Github;
