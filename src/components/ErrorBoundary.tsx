import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    let message = 'Something went wrong while loading this section.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error) {
        if (parsed.error.toLowerCase().includes('quota')) {
          message = 'Daily database limit reached. Please try again tomorrow or contact us on WhatsApp.';
        } else {
          message = 'A database permission or connection issue occurred. Please refresh or contact us on WhatsApp.';
        }
      }
    } catch {
      if (error.message && error.message.length < 180) {
        message = error.message;
      }
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#001B15] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#002D22] border border-white/15 rounded-2xl p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#A8F000]/15 text-[#A8F000] flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl font-bold mb-2">Unable to display page</h1>
            <p className="text-sm text-white/75 mb-6 leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-[#A8F000] text-[#001B15] font-semibold px-5 py-2.5 rounded-full hover:bg-[#96d800] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
