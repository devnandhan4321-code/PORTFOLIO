// #new start - last-resort UI so a render error never leaves a blank page
import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="fatal-error" role="alert">
          <p className="eyebrow">SOMETHING BROKE</p>
          <h1>The page hit an unexpected error.</h1>
          <p>Reloading usually fixes it. If not, email devnandhan4321@gmail.com.</p>
          <button className="button button-light" type="button" onClick={() => window.location.reload()}>
            Reload the page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
// #new end
