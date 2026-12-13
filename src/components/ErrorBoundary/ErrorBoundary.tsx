import { Component, type ErrorInfo, type ReactNode } from 'react';
import { StatusPage } from '../StatusPage/StatusPage';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page render failed', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <StatusPage title="This page didn’t load." />;
    }

    return this.props.children;
  }
}
