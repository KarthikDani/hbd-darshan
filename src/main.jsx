import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    this.setState({ error, info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'red', fontFamily: 'sans-serif', padding: '20px', whiteSpace: 'pre-wrap', backgroundColor: 'black', height: '100vh', overflow: 'auto' }}>
          <h2>🚨 React Crash:</h2>
          <p>{this.state.error && this.state.error.toString()}</p>
          <hr />
          <p>{this.state.info && this.state.info.componentStack}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
