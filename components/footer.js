function Footer() {
    return (
        <footer className="bg-gradient-to-r from-gray-50 to-white border-t-2 border-red-100 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-md">
                                <span className="text-white font-bold text-lg italic">B</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-gray-900 literary-title">Boomi</span>
                        </div>
                        <p className="text-gray-600 text-sm max-w-xs leading-relaxed font-serif italic">
                            Where stories find their readers. Empowering independent authors to share their literary vision directly with the world.
                        </p>
                    </div>
                    
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 literary-title">Discover</h3>
                        <ul className="space-y-3 text-sm text-gray-700">
                            <li><a href="marketplace.html" className="hover:text-red-600 font-serif transition-colors">Browse Marketplace</a></li>
                            <li><a href="dashboard.html" className="hover:text-red-600 font-serif transition-colors">Start Publishing</a></li>
                            <li><a href="login.html" className="hover:text-red-600 font-serif transition-colors">Author Login</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 literary-title">Connect</h3>
                        <ul className="space-y-3 text-sm text-gray-700">
                            <li className="flex items-center gap-2">
                                <div className="icon-message-circle w-4 h-4 text-red-600"></div>
                                <span className="font-serif">+254 738 210 181</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="icon-mail w-4 h-4 text-red-600"></div>
                                <span className="font-serif">support@boomi.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm font-serif">© 2026 Boomi Marketplace. Celebrating Authors & Readers Worldwide.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="text-gray-500 hover:text-red-600 font-medium transition-colors">Terms</a>
                        <a href="#" className="text-gray-500 hover:text-red-600 font-medium transition-colors">Privacy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}