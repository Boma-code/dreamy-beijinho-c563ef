// Homepage App

const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28 bg-cover bg-center bg-fixed" style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=1200&h=700&fit=crop")'
        }}>
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-300 text-red-100 text-sm font-medium mb-6 bg-white/10 backdrop-blur">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-300"></span>
                        </span>
                        Zero Upfront Cost for Authors
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 text-balance literary-title drop-shadow-lg">
                        Publish Once. <br/>
                        <span className="text-red-300">Sell Everywhere.</span>
                    </h1>
                    <p className="text-lg text-gray-100 mb-10 max-w-2xl mx-auto leading-relaxed font-serif italic drop-shadow">
                        Where stories find their readers. Boomi empowers independent authors to share their literary vision directly with the world—no subscriptions, just pure creative commerce.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="dashboard.html" className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 transition-all hover:shadow-lg hover:-translate-y-0.5 shadow-md">
                            Start Publishing
                        </a>
                        <a href="marketplace.html" className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-gray-100 bg-white/20 border-2 border-white/40 rounded-full hover:bg-white/30 hover:border-white/60 transition-all shadow-sm backdrop-blur">
                            Browse Marketplace
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureSection() {
    const features = [
        {
            icon: 'icon-cloud-upload',
            title: 'Manuscript Upload',
            description: 'Share your literary work with the world. Upload your manuscript and cover artwork in minutes with our intuitive platform.'
        },
        {
            icon: 'icon-circle-check',
            title: 'Literary Review',
            description: 'Your work receives careful attention. Get your book reviewed and published to our marketplace within 24 hours.'
        },
        {
            icon: 'icon-coins',
            title: 'Creative Earnings',
            description: 'Earn from your craft. Keep the majority of revenue from each sale. Withdraw directly to M-Pesa or Bank account.'
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 literary-title">Your Publishing Journey</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto font-serif italic">Simple, elegant steps to bring your literary vision to life.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center offset-card rounded-xl p-8 bg-white border-2 border-gray-100 hover:border-red-200 transition-all">
                            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-gray-100 rounded-2xl flex items-center justify-center mb-6 text-red-600 shadow-md">
                                <div className={`${feature.icon} text-3xl`}></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 literary-title">{feature.title}</h3>
                            <p className="text-gray-700 leading-relaxed font-serif">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function WhyChooseSection() {
    return (
        <section className="py-20 bg-gradient-to-r from-white to-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6 literary-title">Why Authors Choose Boomi</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                                        <div className="icon-check text-red-600 text-sm font-bold"></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">No Monthly Fees</h4>
                                    <p className="text-gray-700 text-sm mt-1 font-serif">We only grow when your stories succeed. No hidden subscriptions or platform fees.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                                        <div className="icon-check text-red-600 text-sm font-bold"></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Print on Demand</h4>
                                    <p className="text-gray-700 text-sm mt-1 font-serif">Bring your hardcover to life without holding inventory. We print and deliver.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                                        <div className="icon-check text-red-600 text-sm font-bold"></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">WhatsApp Integration</h4>
                                    <p className="text-gray-700 text-sm mt-1 font-serif">Connect directly with your readers. Build relationships for lasting book sales.</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <a href="dashboard.html" className="text-red-600 font-semibold hover:text-red-700 inline-flex items-center gap-2">
                                Learn more about publishing <div className="icon-arrow-right w-4 h-4"></div>
                            </a>
                        </div>
                    </div>
                    <div className="relative">
                         <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-gray-600 rounded-2xl transform rotate-3 opacity-25"></div>
                         <img 
                            src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                            alt="Book showcase" 
                            className="relative rounded-2xl image-depth w-full object-cover h-[400px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeaturedBooks() {
    const [books, setBooks] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        async function loadBooks() {
            try {
                const data = await getFeaturedBooks(4);
                setBooks(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadBooks();
    }, []);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2 literary-title">Featured Titles</h2>
                        <p className="text-gray-600 font-serif italic">Discover the latest literary works from our community of authors.</p>
                    </div>
                    <a href="marketplace.html" className="hidden sm:inline-flex items-center gap-2 text-red-600 font-medium hover:text-red-700 transition-colors">
                        View All Titles <div className="icon-arrow-right w-4 h-4"></div>
                    </a>
                </div>

                {loading ? (
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="animate-pulse">
                                <div className="bg-gray-300 aspect-[2/3] rounded-xl mb-4"></div>
                                <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {books.map(book => (
                            <BookCard key={book.objectId} book={book} />
                        ))}
                    </div>
                )}
                
                <div className="mt-10 text-center sm:hidden">
                    <a href="marketplace.html" className="inline-block px-6 py-3 border-2 border-red-200 rounded-full text-gray-700 font-medium hover:bg-red-50 transition-colors">
                        View All Titles
                    </a>
                </div>
            </div>
        </section>
    );
}

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <HeroSection />
                <FeatureSection />
                <WhyChooseSection />
                <FeaturedBooks />
            </main>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <SafeErrorBoundary>
        <App />
    </SafeErrorBoundary>
);
