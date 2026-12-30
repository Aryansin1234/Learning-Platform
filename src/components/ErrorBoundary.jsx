import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="callout callout-warning">
        <div className="callout-title">{this.props.label || 'Something broke while rendering this'}</div>
        <div className="callout-body">
          <code>{String(this.state.error.message || this.state.error)}</code>
        </div>
      </div>
    );
  }
}
