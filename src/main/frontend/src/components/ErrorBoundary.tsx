import React from 'react'

export class ErrorBoundary extends React.Component<React.PropsWithChildren, { hasError: boolean; error?: any }> {
  constructor(props: React.PropsWithChildren) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error }
  }

  componentDidCatch(error: any, errorInfo: any) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Something went wrong</h2>
          <pre className="text-xs text-red-600 bg-red-50 p-2 rounded overflow-auto">
            {String(this.state.error)}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
