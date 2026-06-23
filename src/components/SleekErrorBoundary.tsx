import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SleekErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 border rounded-lg bg-red-50 text-center">
          <h2 className="text-xl font-bold text-red-600">Something went wrong.</h2>
          <button onClick={() => this.setState({ hasError: false })} className="mt-4 p-2 bg-red-500 text-white rounded">Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}
