import React from 'react';
import { RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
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
        <div className="min-h-screen bg-[#FFF9EC] flex items-center justify-center p-6">
          <div className="max-w-sm w-full bg-white rounded-3xl border border-[#E6DCC4] p-6 text-center space-y-4 shadow-md">
            <h1 className="text-lg font-black text-[#0F4A33]">Something went wrong</h1>
            <p className="text-xs text-[#53665C]">
              Let&apos;s refresh the Shree Anna app cleanly. Your saved data is safe.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[46px] px-5 rounded-xl bg-[#0F4A33] text-[#F5B90A] text-sm font-bold inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
