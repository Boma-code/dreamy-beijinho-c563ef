function BookCard({ book }) {
    if (!book) return null;
    const { title, author_name, cover_url, price_digital, price_print, category } = book.objectData;
    const bookId = book.objectId;

    return (
        <a href={`product.html?id=${bookId}`} className="group block h-full">
            <div className="bg-white rounded-xl overflow-hidden border-2 border-gray-100 hover:border-red-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col offset-card">
                <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
                    <img 
                        src={cover_url || "https://placehold.co/400x600?text=No+Cover"} 
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 image-depth"
                    />
                    <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-red-600 shadow-md border border-red-100">
                        {category}
                    </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-red-600 transition-colors literary-title">{title}</h3>
                    <p className="text-gray-600 text-sm mb-4 font-serif italic">{author_name}</p>
                    
                    <div className="mt-auto pt-4 border-t-2 border-gray-100 flex justify-between items-center">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Digital</span>
                            <span className="font-bold text-gray-900">KES {price_digital}</span>
                        </div>
                        {price_print && (
                            <div className="flex flex-col text-right">
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Print</span>
                                <span className="font-bold text-gray-900">KES {price_print}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </a>
    );
}