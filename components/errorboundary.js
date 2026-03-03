class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full">
                        <div className="flex items-center gap-3 mb-6 text-red-600">
                            <div className="icon-circle-alert text-3xl"></div>
                            <h2 className="text-2xl font-bold">Something went wrong</h2>
                        </div>
                        <p className="text-gray-600 mb-4">We're sorry, but the application encountered an unexpected error.</p>
                        
                        <details className="bg-gray-100 p-4 rounded-lg border border-gray-200 overflow-auto max-h-60 text-sm font-mono text-gray-800">
                            <summary className="cursor-pointer font-semibold text-gray-600 mb-2">Error Details</summary>
                            <div className="whitespace-pre-wrap">
                                {this.state.error && this.state.error.toString()}
                                <br />
                                {this.state.errorInfo && this.state.errorInfo.componentStack}
                            </div>
                        </details>

                        <div className="mt-6 flex justify-end">
                            <button 
                                onClick={() => window.location.reload()} 
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                            >
                                Reload Page
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

window.ErrorBoundary = ErrorBoundary;