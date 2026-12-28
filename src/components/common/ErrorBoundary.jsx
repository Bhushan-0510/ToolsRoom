import { Component } from "react";
import { Link } from "react-router";

export class ToolErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      const msg = this.state.error?.message || "";
      const isChunkError =
        /failed to fetch dynamically imported module|loading chunk|importing a module script failed/i.test(
          msg
        );

      return (
        <div
          role="alert"
          className="rounded-[20px] border-[1.5px] border-error bg-surface p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-bold text-error">
            {isChunkError ? "Failed to load tool module" : "This tool ran into an error"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {isChunkError
              ? "The browser could not load this tool's script bundle. Reload the page to fetch the latest version."
              : "Something unexpected happened inside this tool workspace. Your data stays on this device."}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="th-btn inline-flex min-h-[44px] items-center rounded-[12px] border border-primary/30 bg-primary px-5 py-2 font-semibold text-[#FAF8F4] dark:text-[#0A0E0D]"
            >
              Reload
            </button>
            <Link
              to="/tools"
              className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2 font-semibold text-ink"
            >
              Back to all tools
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
