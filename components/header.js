function Header() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
        const storedUser = localStorage.getItem('boomi_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('boomi_user');
        setUser(null);
        window.location.href = 'index.html';
    };

    const navLinks = [
        { name: 'Marketplace', href: 'marketplace.html' },
        { name: 'Start Publishing', href: 'dashboard.html' },
    ];

    return (
        <header className="fixed w-full bg-red-600 z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <a href="index.html" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md">
                                <span className="text-red-600 font-bold text-lg italic">B</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white literary-title">Boomi</span>
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                className="text-white hover:text-red-100 font-medium transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        
                        {user ? (
                            <div className="relative group">
                                <button className="flex items-center space-x-2 text-white hover:text-red-100 font-medium cursor-pointer focus:outline-none">
                                    <span>{user.name}</span>
                                    <div className="icon-chevron-down w-4 h-4"></div>
                                </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-50">
                                {user.role === 'admin' && (
                                    <a href="admin.html" className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 cursor-pointer">
                                        Admin Dashboard
                                    </a>
                                )}
                                <a href="dashboard.html" className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 cursor-pointer">
                                    Author Dashboard
                                </a>
                                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium cursor-pointer">
                                    Logout
                                </button>
                                </div>
                            </div>
                        ) : (
                            <a 
                                href="login.html" 
                                className="bg-red-600 text-white px-5 py-2 rounded-full font-medium hover:bg-red-700 transition-colors shadow-md cursor-pointer"
                            >
                                Login
                            </a>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white hover:text-red-100 p-2"
                        >
                            <div className={isMenuOpen ? "icon-x text-2xl" : "icon-menu text-2xl"}></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-red-700 px-4 pt-2 pb-4 space-y-2">
                    {navLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href} 
                            className="block px-3 py-2 text-base font-medium text-white hover:bg-red-600 rounded-md"
                        >
                            {link.name}
                        </a>
                    ))}
                    {user ? (
                        <>
                             {user.role === 'admin' && (
                                <a href="admin.html" className="block px-3 py-2 text-base font-medium text-white hover:bg-red-600 rounded-md cursor-pointer">Admin Dashboard</a>
                            )}
                            <a href="dashboard.html" className="block px-3 py-2 text-base font-medium text-white hover:bg-red-600 rounded-md cursor-pointer">Dashboard</a>
                            <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-base font-medium text-white hover:bg-red-600 rounded-md cursor-pointer focus:outline-none">Logout</button>
                        </>
                    ) : (
                        <a 
                            href="login.html" 
                            className="block px-3 py-2 text-base font-medium text-white hover:bg-red-600 rounded-md"
                        >
                            Login
                        </a>
                    )}
                </div>
            )}
        </header>
    );
}