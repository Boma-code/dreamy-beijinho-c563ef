const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function LoginApp() {
    const [isSignUp, setIsSignUp] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [name, setName] = React.useState('');
    const [userType, setUserType] = React.useState('seller'); // 'admin' or 'seller'
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const user = await loginUser(email, password, userType);
            if (user) {
                // Store user in localStorage
                localStorage.setItem('boomi_user', JSON.stringify(user));
                // All users go to dashboard (admin or author/seller)
                window.location.href = 'dashboard.html';
            } else {
                setError('Invalid email or password. Please try again.');
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            setError('Login failed. Please try again.');
            setLoading(false);
        }
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        // Validation
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setLoading(false);
            return;
        }

        try {
            const newUser = await createUser(name, email, password, userType);
            if (newUser) {
                // Store user in localStorage
                localStorage.setItem('boomi_user', JSON.stringify(newUser));
                setSuccess('Account created successfully! Redirecting...');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                setError('Failed to create account. Email may already exist.');
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            setError('Sign up failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gradient-hero">
            <Header />
            <main className="flex-grow flex items-center justify-center px-4 py-12">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border-2 border-red-100 p-8">
                    <div className="text-center mb-8">
                         <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                            <span className="text-white font-bold text-2xl italic">B</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 literary-title">{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
                        <p className="text-gray-600 mt-2 font-serif italic">{isSignUp ? 'Join Boomi and start publishing' : 'Enter your credentials to access your dashboard'}</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg flex items-start gap-3 text-red-700 text-sm">
                            <div className="icon-circle-alert mt-0.5"></div>
                            <p>{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg flex items-start gap-3 text-green-700 text-sm">
                            <div className="icon-circle-check mt-0.5"></div>
                            <p>{success}</p>
                        </div>
                    )}

                    <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="space-y-5">
                        {!isSignUp && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Login as:</label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setUserType('seller')}
                                        className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all cursor-pointer focus:outline-none ${
                                            userType === 'seller' ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Author
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setUserType('admin')}
                                        className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all cursor-pointer focus:outline-none ${
                                            userType === 'admin' ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Admin
                                    </button>
                                </div>
                            </div>
                        )}

                        {isSignUp && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">I am an:</label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setUserType('seller')}
                                        className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all cursor-pointer focus:outline-none ${
                                            userType === 'seller' ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Author
                                    </button>
                                </div>
                            </div>
                        )}

                        {isSignUp && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                <input 
                                    type="text" 
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                placeholder="name@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        {isSignUp && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                                <input 
                                    type="password" 
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-3 px-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md cursor-pointer"
                        >
                            {loading ? (isSignUp ? 'Creating account...' : 'Signing in...') : (isSignUp ? 'Create Account' : 'Sign In')}
                        </button>
                    </form>
                    
                    <div className="mt-6 text-center text-sm border-t border-gray-200 pt-4">
                        <p className="text-gray-600">
                            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                            <button 
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setError('');
                                    setSuccess('');
                                    setEmail('');
                                    setPassword('');
                                    setConfirmPassword('');
                                    setName('');
                                }}
                                className="text-red-600 font-semibold hover:underline cursor-pointer focus:outline-none"
                            >
                                {isSignUp ? 'Sign In' : 'Sign Up'}
                            </button>
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <SafeErrorBoundary>
        <LoginApp />
    </SafeErrorBoundary>
);
