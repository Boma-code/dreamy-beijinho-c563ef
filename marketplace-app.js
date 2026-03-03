const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function MarketplaceApp() {
    const [books, setBooks] = React.useState([]);
    const [filteredBooks, setFilteredBooks] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [selectedCategory, setSelectedCategory] = React.useState('All');
    const [priceRange, setPriceRange] = React.useState('all'); // all, low, mid, high

    const categories = ['All', 'Fiction', 'Non-Fiction', 'Business', 'Self-Help', 'Technology', 'Science', 'Kids'];

    React.useEffect(() => {
        async function loadBooks() {
            try {
                // In a real app we would have a specific API for this with filtering params
                const response = await trickleListObjects('books', 100, true);
                if (response && response.items) {
                    const approvedBooks = response.items.filter(item => item.objectData.status === 'approved');
                    setBooks(approvedBooks);
                    setFilteredBooks(approvedBooks);
                }
            } catch (err) {
                console.error("Error loading marketplace books:", err);
            } finally {
                setLoading(false);
            }
        }
        loadBooks();
    }, []);

    // Filter Logic
    React.useEffect(() => {
        let result = books;

        // 1. Search
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter(book => 
                book.objectData.title.toLowerCase().includes(lowerQuery) || 
                book.objectData.author_name.toLowerCase().includes(lowerQuery)
            );
        }

        // 2. Category
        if (selectedCategory !== 'All') {
            result = result.filter(book => book.objectData.category === selectedCategory);
        }

        // 3. Price Range (Based on Digital Price for simplicity)
        if (priceRange !== 'all') {
            result = result.filter(book => {
                const price = book.objectData.price_digital;
                if (priceRange === 'free') return price === 0;
                if (priceRange === 'low') return price < 500;
                if (priceRange === 'mid') return price >= 500 && price < 1500;
                if (priceRange === 'high') return price >= 1500;
                return true;
            });
        }

        setFilteredBooks(result);
    }, [books, searchQuery, selectedCategory, priceRange]);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-10 text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Our Marketplace</h1>
                        <p className="text-gray-500 text-lg">Find your next favorite book from independent authors around the world.</p>
                    </div>

                    {/* Search and Filter Bar */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-10">
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            {/* Search */}
                            <div className="relative flex-grow w-full md:w-auto">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <div className="icon-search text-gray-400 text-lg"></div>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by title or author..."
                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Category Filter */}
                            <div className="w-full md:w-48">
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-200 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-lg bg-gray-50"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                             {/* Price Filter */}
                             <div className="w-full md:w-48">
                                <select
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                    className="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-200 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-lg bg-gray-50"
                                >
                                    <option value="all">Any Price</option>
                                    <option value="free">Free</option>
                                    <option value="low">Under KES 500</option>
                                    <option value="mid">KES 500 - 1500</option>
                                    <option value="high">Above KES 1500</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Results Area */}
                    {loading ? (
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="animate-pulse">
                                    <div className="bg-gray-200 aspect-[2/3] rounded-xl mb-4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : filteredBooks.length > 0 ? (
                        <div>
                            <p className="text-gray-500 mb-6 text-sm">{filteredBooks.length} results found</p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {filteredBooks.map(book => (
                                    <BookCard key={book.objectId} book={book} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                                <div className="icon-search text-red-600 text-2xl"></div>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">No books found</h3>
                            <p className="text-gray-500 mt-1">Try adjusting your search or filters to find what you're looking for.</p>
                            <button 
                                onClick={() => {setSearchQuery(''); setSelectedCategory('All'); setPriceRange('all');}}
                                className="mt-4 text-red-600 hover:text-red-700 font-medium"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}

                </div>
            </main>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <SafeErrorBoundary>
        <MarketplaceApp />
    </SafeErrorBoundary>
);
