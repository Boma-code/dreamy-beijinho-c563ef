const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function ProductApp() {
    const [book, setBook] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        async function loadBook() {
            try {
                // Get ID from URL query params
                const urlParams = new URLSearchParams(window.location.search);
                const bookId = urlParams.get('id');

                if (!bookId) {
                    setError("Book ID not found");
                    setLoading(false);
                    return;
                }

                const data = await getBookById(bookId);
                if (data) {
                    setBook(data);
                } else {
                    setError("Book not found");
                }
            } catch (err) {
                console.error("Error loading book:", err);
                setError("Failed to load book details");
            } finally {
                setLoading(false);
            }
        }
        loadBook();
    }, []);

    const handleOrder = (type) => {
        if (!book) return;
        const { title, price_digital, price_print } = book.objectData;
        const price = type === 'digital' ? price_digital : price_print;
        
        // WhatsApp Message format: "Hi Boomi, I want to order [Book Title] – [Digital/Print Version]."
        const message = `Hi Boomi, I want to order ${title} – ${type === 'digital' ? 'Digital Version' : 'Print Version'} (KES ${price}).`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappNumber = "254738210181"; // Format: Country code + Number without +
        
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    };

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow flex items-center justify-center">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-500">Loading book details...</p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    if (error || !book) {
         return (
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow flex items-center justify-center">
                    <div className="text-center max-w-md px-4">
                        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="icon-circle-alert text-red-500 text-2xl"></div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Book not found</h2>
                        <p className="text-gray-500 mb-6">{error || "The book you are looking for might have been removed or does not exist."}</p>
                        <a href="marketplace.html" className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                            Back to Marketplace
                        </a>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const { title, author_name, description, category, cover_url, price_digital, price_print, is_print_enabled, pages, language } = book.objectData;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    {/* Breadcrumbs */}
                    <nav className="flex mb-8 text-sm text-gray-500">
                        <a href="index.html" className="hover:text-gray-900">Home</a>
                        <span className="mx-2">/</span>
                        <a href="marketplace.html" className="hover:text-gray-900">Marketplace</a>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900 font-medium truncate max-w-[200px]">{title}</span>
                    </nav>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                            {/* Left Column: Image */}
                            <div className="md:col-span-5 lg:col-span-4 bg-gray-100 p-8 flex items-center justify-center">
                                <div className="relative shadow-2xl rounded-lg max-w-[300px] w-full">
                                    <img 
                                        src={cover_url || "https://placehold.co/400x600?text=No+Cover"} 
                                        alt={title}
                                        className="w-full h-auto rounded-lg"
                                    />
                                </div>
                            </div>

                            {/* Right Column: Details */}
                            <div className="md:col-span-7 lg:col-span-8 p-8 md:p-12 flex flex-col">
                                <div className="mb-2">
                                    <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-semibold uppercase tracking-wide">
                                        {category}
                                    </span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h1>
                                <div className="flex items-center gap-2 mb-6 text-gray-600">
                                    <span>by</span>
                                    <span className="font-semibold text-gray-900">{author_name}</span>
                                </div>

                                <div className="prose prose-gray max-w-none mb-10 text-gray-600 leading-relaxed">
                                    {description}
                                </div>

                                {/* Metadata Grid */}
                                <div className="grid grid-cols-2 gap-6 mb-10 border-t border-b border-gray-100 py-6">
                                    <div>
                                        <h4 className="text-xs uppercase tracking-wide text-gray-400 font-semibold mb-1">Pages</h4>
                                        <p className="font-medium text-gray-900">{pages || "N/A"}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-xs uppercase tracking-wide text-gray-400 font-semibold mb-1">Language</h4>
                                        <p className="font-medium text-gray-900">{language || "English"}</p>
                                    </div>
                                </div>

                                {/* Pricing Options */}
                                <div className="mt-auto space-y-4">
                                    {/* Digital Option */}
                                    <div className="flex items-center justify-between p-4 rounded-xl border border-red-100 bg-red-50/50">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                                <div className="icon-tablet-smartphone w-5 h-5"></div>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">Digital Version</h3>
                                                <p className="text-xs text-gray-500">PDF / eBook format</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-xl font-bold text-gray-900">KES {price_digital}</span>
                                            <button 
                                                onClick={() => handleOrder('digital')}
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-sm hover:shadow"
                                            >
                                                <span>Buy Digital</span>
                                                <div className="icon-message-circle w-4 h-4"></div>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Print Option */}
                                    {is_print_enabled && (
                                        <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-red-200 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                                    <div className="icon-book-open w-5 h-5"></div>
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900">Print Copy</h3>
                                                    <p className="text-xs text-gray-500">High-quality paperback</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-xl font-bold text-gray-900">KES {price_print}</span>
                                                <button 
                                                    onClick={() => handleOrder('print')}
                                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-sm hover:shadow"
                                                >
                                                    <span>Buy Print</span>
                                                    <div className="icon-message-circle w-4 h-4"></div>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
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
        <ProductApp />
    </SafeErrorBoundary>
);
