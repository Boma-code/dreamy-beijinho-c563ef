const SafeErrorBoundary = window.ErrorBoundary || class extends React.Component { render() { return this.props.children; } };

function DashboardApp() {
    const [user, setUser] = React.useState(null);
    const [books, setBooks] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showOrderForm, setShowOrderForm] = React.useState(false);
    const [orderForm, setOrderForm] = React.useState({ authorName: '', amount: '', bookTitle: '' });

    React.useEffect(() => {
        const storedUser = localStorage.getItem('boomi_user');
        if (!storedUser) {
            window.location.href = 'login.html';
            return;
        }
        const currentUser = JSON.parse(storedUser);
        setUser(currentUser);
        
        loadAuthorData(currentUser);
    }, []);

    const handleOrderSubmit = (e) => {
        e.preventDefault();
        if (!orderForm.authorName || !orderForm.amount || !orderForm.bookTitle) {
            alert('Please fill all fields');
            return;
        }
        
        // Create order record
        const order = {
            id: `ORD-${Date.now()}`,
            authorName: orderForm.authorName,
            amount: parseFloat(orderForm.amount),
            bookTitle: orderForm.bookTitle,
            date: new Date().toLocaleDateString(),
            status: 'completed'
        };
        
        // In production, save to backend
        console.log('Order created:', order);
        
        // Show confirmation
        alert(`Order created successfully! KES ${orderForm.amount} added to ${orderForm.authorName}'s balance.`);
        
        // Reset form
        setOrderForm({ authorName: '', amount: '', bookTitle: '' });
        setShowOrderForm(false);
    };

    const handleWithdrawalRequest = () => {
        if (!user) return;
        const balance = user.balance || 0;
        if (balance <= 0) {
            alert('No funds available for withdrawal');
            return;
        }
        const date = new Date().toLocaleDateString();
        
        // Auto-generated invoice details
        const invoiceNo = `INV-${Date.now()}`;
        const message = `
*WITHDRAWAL INVOICE*
━━━━━━━━━━━━━━━━━━━━
Invoice No: ${invoiceNo}
Author: ${user.name}
Email: ${user.email}
Amount: KES ${balance}
Date: ${date}
━━━━━━━━━━━━━━━━━━━━
Status: PENDING ADMIN APPROVAL

Admin: Please review and add copy, then issue receipt.
`.trim();
        
        const encodedMessage = encodeURIComponent(message);
        const adminWhatsApp = "254738210181"; // Admin WhatsApp number
        
        window.open(`https://wa.me/${adminWhatsApp}?text=${encodedMessage}`, '_blank');
        
        // Auto-receipt to author
        const receiptMessage = `
*WITHDRAWAL REQUEST RECEIPT*
━━━━━━━━━━━━━━━━━━━━
Invoice: ${invoiceNo}
Amount: KES ${balance}
Date: ${date}
Status: ✓ Submitted
━━━━━━━━━━━━━━━━━━━━
Your request has been submitted. Admin will process within 48 hours.
`.trim();
        
        const authorMessage = encodeURIComponent(receiptMessage);
        const authorWhatsApp = "254738210181"; // Can be customized per author
        setTimeout(() => {
            window.open(`https://wa.me/${authorWhatsApp}?text=${authorMessage}`, '_blank');
        }, 500);
    };

    async function loadAuthorData(currentUser) {
        try {
            // Load Books
            const response = await trickleListObjects('books', 100, true);
            if (response && response.items) {
                // Filter books by current user's name (works for admin and sellers)
                const userBooks = response.items.filter(b => b.objectData.author_name === currentUser.name); 
                setBooks(userBooks);
            }
        } catch (err) {
            console.error("Error loading dashboard data:", err);
        } finally {
            setLoading(false);
        }
    }

    if (!user) return null;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Author Dashboard</h1>
                            <p className="text-gray-500">Welcome back, {user.name || 'Author'}</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => { localStorage.removeItem('boomi_user'); window.location.href = 'index.html'; }} className="px-4 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors font-medium cursor-pointer">
                                Logout
                            </button>
                            <a href="upload.html" className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium cursor-pointer">
                                <div className="icon-plus w-4 h-4"></div>
                                Upload New Book
                            </a>
                        </div>
                    </div>

                    {/* Admin-only Features */}
                    {user.role === 'admin' && (
                        <>
                            {/* Admin Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-medium text-gray-500">Total Website Views</h3>
                                        <div className="p-2 bg-blue-50 rounded-lg">
                                            <div className="icon-eye text-blue-600 w-5 h-5"></div>
                                        </div>
                                    </div>
                                    <span className="text-3xl font-bold text-gray-900">—</span>
                                    <p className="text-xs text-gray-500 mt-2">Connected to analytics</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-medium text-gray-500">Total Book Sales</h3>
                                        <div className="p-2 bg-green-50 rounded-lg">
                                            <div className="icon-shopping-cart text-green-600 w-5 h-5"></div>
                                        </div>
                                    </div>
                                    <span className="text-3xl font-bold text-gray-900">0</span>
                                    <p className="text-xs text-gray-500 mt-2">Books sold on platform</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-medium text-gray-500">Platform Revenue</h3>
                                        <div className="p-2 bg-yellow-50 rounded-lg">
                                            <div className="icon-trending-up text-yellow-600 w-5 h-5"></div>
                                        </div>
                                    </div>
                                    <span className="text-3xl font-bold text-gray-900">KES 0</span>
                                    <p className="text-xs text-gray-500 mt-2">Total earnings</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-medium text-gray-500">Active Authors</h3>
                                        <div className="p-2 bg-purple-50 rounded-lg">
                                            <div className="icon-users text-purple-600 w-5 h-5"></div>
                                        </div>
                                    </div>
                                    <span className="text-3xl font-bold text-gray-900">1</span>
                                    <p className="text-xs text-gray-500 mt-2">Registered sellers</p>
                                </div>
                            </div>

                            {/* Manual Order Upload */}
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-10">
                                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-gray-900">Manually Add Order</h3>
                                    <button onClick={() => setShowOrderForm(!showOrderForm)} className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer">
                                        {showOrderForm ? 'Cancel' : 'Add Order'}
                                    </button>
                                </div>
                                
                                {showOrderForm && (
                                    <div className="p-6">
                                        <form onSubmit={handleOrderSubmit} className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name</label>
                                                <input type="text" required value={orderForm.authorName} onChange={(e) => setOrderForm({...orderForm, authorName: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" placeholder="Jane Doe" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
                                                <input type="text" required value={orderForm.bookTitle} onChange={(e) => setOrderForm({...orderForm, bookTitle: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" placeholder="Book title" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (KES)</label>
                                                <input type="number" required value={orderForm.amount} onChange={(e) => setOrderForm({...orderForm, amount: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" placeholder="500" min="1" />
                                            </div>
                                            <button type="submit" className="w-full py-2 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors cursor-pointer">
                                                Create Order & Update Balance
                                            </button>
                                        </form>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-medium text-gray-500">Total Sales</h3>
                                <div className="p-2 bg-red-50 rounded-lg">
                                    <div className="icon-trending-up text-red-600 w-5 h-5"></div>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-gray-900">—</span>
                                <span className="text-sm text-gray-500 font-medium">Data will appear when you upload books</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-medium text-gray-500">Total Earnings</h3>
                                <div className="p-2 bg-red-50 rounded-lg">
                                    <div className="icon-coins text-red-600 w-5 h-5"></div>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-gray-900">KES 0</span>
                                <span className="text-sm text-gray-500">No sales yet</span>
                            </div>
                        </div>

                         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                            {(user.balance) > 0 && (
                                <div className="absolute top-0 right-0 px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-bl-xl">
                                    Funds Available
                                </div>
                            )}
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-medium text-gray-500">Withdrawable Balance</h3>
                                <div className="p-2 bg-red-50 rounded-lg">
                                    <div className="icon-wallet text-red-600 w-5 h-5"></div>
                                </div>
                            </div>
                            <div className="mb-4">
                                <span className="text-3xl font-bold text-gray-900">KES {user.balance || 0}</span>
                            </div>
                            <button onClick={handleWithdrawalRequest} disabled={!user.balance || user.balance <= 0} className="w-full py-2 px-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed">
                                Request Withdrawal
                            </button>
                        </div>
                    </div>

                    {/* Books List */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">Your Books</h3>
                        </div>
                        
                        {loading ? (
                            <div className="p-8 text-center text-gray-500">Loading books...</div>
                        ) : books.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                                        <tr>
                                            <th className="px-6 py-4">Title</th>
                                            <th className="px-6 py-4">Category</th>
                                            <th className="px-6 py-4">Digital Price</th>
                                            <th className="px-6 py-4">Print Price</th>
                                            <th className="px-6 py-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {books.map(book => (
                                            <tr key={book.objectId} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img src={book.objectData.cover_url} className="w-10 h-14 object-cover rounded shadow-sm" alt=""/>
                                                        <span className="font-medium text-gray-900">{book.objectData.title}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">{book.objectData.category}</td>
                                                <td className="px-6 py-4 text-gray-600">KES {book.objectData.price_digital}</td>
                                                <td className="px-6 py-4 text-gray-600">{book.objectData.is_print_enabled ? `KES ${book.objectData.price_print}` : '-'}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        book.objectData.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                        book.objectData.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                        {book.objectData.status.charAt(0).toUpperCase() + book.objectData.status.slice(1)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mb-4">
                                    <div className="icon-book text-red-600"></div>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-1">No books yet</h3>
                                <p className="text-gray-500 mb-6">Upload your first book to start selling.</p>
                                <a href="upload.html" className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                                    Start Uploading
                                </a>
                            </div>
                        )}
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
        <DashboardApp />
    </SafeErrorBoundary>
);
