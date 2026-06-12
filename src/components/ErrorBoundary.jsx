import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an unhandled interface exception:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0d0a08] flex flex-col items-center justify-center text-center p-8">
          <h2 className="text-xl font-serif text-[#c49b76] tracking-widest uppercase mb-4">Something went wrong</h2>
          <p className="text-xs text-[#8c8075] tracking-wide uppercase font-light">The UI sequence was interrupted. Please refresh your browser.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;