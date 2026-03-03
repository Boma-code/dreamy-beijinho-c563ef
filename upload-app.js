const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function UploadApp() {
    const [user, setUser] = React.useState(null);
    const [submitting, setSubmitting] = React.useState(false);
    
    const [formData, setFormData] = React.useState({
        title: '',
        description: '',
        category: 'Fiction',
        cover_url: '',
        price_digital: '',
        price_print: '',
        is_print_enabled: false,
        pages: '',
        language: 'English'
    });

    React.useEffect(() => {
        const storedUser = localStorage.getItem('boomi_user');
        if (!storedUser) {
            window.location.href = 'login.html';
            return;
        }
        setUser(JSON.parse(storedUser));
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            // Validate minimal inputs
            if (!formData.title || !formData.cover_url || !formData.price_digital) {
                alert("Please fill in all required fields.");
                setSubmitting(false);
                return;
            }

            const newBook = {
                title: formData.title,
                author_id: user.objectId,
                author_name: user.objectData.name,
                description: formData.description,
                category: formData.category,
                cover_url: formData.cover_url,
                price_digital: Number(formData.price_digital),
                price_print: formData.is_print_enabled ? Number(formData.price_print) : 0,
                is_print_enabled: formData.is_print_enabled,
                status: 'pending',
                pages: Number(formData.pages) || 0,
                language: formData.language
            };

            await trickleCreateObject('books', newBook);
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
            
        } catch (err) {
            console.error("Error uploading book:", err);
            alert("Failed to upload book. Please try again.");
            setSubmitting(false);
        }
    };

    if (!user) return null;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-8">
                        <a href="dashboard.html" className="inline-flex items-center gap-2 text-gray-600 hover:text-red-600 mb-4 text-sm font-medium transition-colors">
                            <div className="icon-arrow-left w-4 h-4"></div> Back to Dashboard
                        </a>
                        <h1 className="text-2xl font-bold text-gray-900 literary-title">Publish Your Literary Work</h1>
                        <p className="text-gray-700 font-serif italic">Share your story with readers worldwide through Boomi's marketplace.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md border-2 border-gray-100 p-8 space-y-8">
                        {/* Basic Info */}
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-red-100 pb-2 literary-title">Book Details</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title *</label>
                                    <input 
                                        type="text" 
                                        name="title"
                                        required
                                        placeholder="Enter your book title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                                    <select 
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-white transition-all"
                                    >
                                        {['Fiction', 'Non-Fiction', 'Business', 'Self-Help', 'Technology', 'Science', 'Kids', 'Poetry', 'Drama'].map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Language</label>
                                    <input 
                                        type="text" 
                                        name="language"
                                        placeholder="e.g., English, Swahili"
                                        value={formData.language}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                                    <textarea 
                                        name="description"
                                        required
                                        rows="4"
                                        placeholder="Tell readers what your book is about. Make it compelling!"
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all font-serif"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Media */}
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-red-100 pb-2 literary-title">Cover & Media</h2>
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image URL *</label>
                                <input 
                                    type="url" 
                                    name="cover_url"
                                    required
                                    placeholder="https://example.com/cover.jpg"
                                    value={formData.cover_url}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                                />
                                <p className="text-xs text-gray-600 mt-2 font-serif italic\">Provide a direct link to your cover image (JPG/PNG). For best results, use 1000x1400px dimensions.</p>\n                            </div>\n                            \n                            <div>\n                                <label className=\"block text-sm font-semibold text-gray-700 mb-2\">Number of Pages</label>\n                                <input \n                                    type=\"number\" \n                                    name=\"pages\"\n                                    placeholder=\"e.g., 200\"\n                                    value={formData.pages}\n                                    onChange={handleChange}\n                                    className=\"w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all\"\n                                />\n                            </div>\n                        </div>\n\n                        {/* Pricing */}\n                        <div className=\"space-y-6\">\n                            <h2 className=\"text-lg font-bold text-gray-900 border-b-2 border-red-100 pb-2 literary-title\">Pricing</h2>\n                            \n                            <div className=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n                                <div>\n                                    <label className=\"block text-sm font-semibold text-gray-700 mb-2\">Digital Price (KES) *</label>\n                                    <input \n                                        type=\"number\" \n                                        name=\"price_digital\"\n                                        required\n                                        min=\"0\"\n                                        placeholder=\"e.g., 500\"\n                                        value={formData.price_digital}\n                                        onChange={handleChange}\n                                        className=\"w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all\"\n                                    />\n                                </div>\n\n                                <div className=\"space-y-4\">\n                                    <div className=\"flex items-center gap-2 mt-8\">\n                                        <input \n                                            type=\"checkbox\" \n                                            id=\"print_toggle\"\n                                            name=\"is_print_enabled\"\n                                            checked={formData.is_print_enabled}\n                                            onChange={handleChange}\n                                            className=\"w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-600 cursor-pointer\"\n                                        />\n                                        <label htmlFor=\"print_toggle\" className=\"text-sm font-semibold text-gray-700 select-none cursor-pointer\">Enable Print-on-Demand?</label>\n                                    </div>\n                                    \n                                    {formData.is_print_enabled && (\n                                        <div>\n                                            <label className=\"block text-sm font-semibold text-gray-700 mb-2\">Print Price (KES) *</label>\n                                            <input \n                                                type=\"number\" \n                                                name=\"price_print\"\n                                                required={formData.is_print_enabled}\n                                                min=\"0\"\n                                                placeholder=\"e.g., 1500\"\n                                                value={formData.price_print}\n                                                onChange={handleChange}\n                                                className=\"w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all\"\n                                            />\n                                        </div>\n                                    )}\n                                </div>\n                            </div>\n                        </div>\n\n                        <div className=\"pt-6 border-t-2 border-gray-100 flex justify-end gap-4\">\n                            <a href=\"dashboard.html\" className=\"px-6 py-2.5 border-2 border-gray-200 rounded-lg text-gray-700 font-semibold hover:bg-red-50 hover:border-red-200 transition-all\">Cancel</a>\n                            <button \n                                type=\"submit\" \n                                disabled={submitting}\n                                className=\"px-6 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md\"\n                            >\n                                {submitting ? 'Publishing...' : 'Publish Book'}\n                            </button>\n                        </div>\n                    </form>\n                </div>\n            </main>\n            <Footer />\n        </div>\n    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <SafeErrorBoundary>
        <UploadApp />
    </SafeErrorBoundary>
);
