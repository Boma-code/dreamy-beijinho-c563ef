// Image Upload Component with After Effects Styling
function ImageUploadComponent({ onImageUpload, maxSize = 20 * 1024 * 1024 }) {
    const [images, setImages] = React.useState([]);
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');
    const fileInputRef = React.useRef(null);

    const handleFileClick = () => {
        fileInputRef.current?.click();
    };

    const validateFile = (file) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (!validTypes.includes(file.type)) {
            setError('Invalid file type. Please upload JPG, PNG, WebP, or GIF.');
            return false;
        }
        if (file.size > maxSize) {
            setError(`File too large. Maximum size is ${maxSize / 1024 / 1024}MB.`);
            return false;
        }
        return true;
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files || []);
        setError('');
        setSuccess('');

        files.forEach(file => {
            if (validateFile(file)) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const newImage = {
                        id: Date.now() + Math.random(),
                        src: event.target.result,
                        name: file.name,
                        size: file.size,
                        type: file.type
                    };
                    setImages(prev => [...prev, newImage]);
                    if (onImageUpload) {
                        onImageUpload(newImage);
                    }
                };
                reader.readAsDataURL(file);
                setSuccess(`Successfully uploaded ${file.name}`);
            }
        });
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    };

    const handleDragLeave = (e) => {
        e.currentTarget.classList.remove('dragover');
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files || []);
        
        const fileInput = fileInputRef.current;
        if (fileInput) {
            const dataTransfer = new DataTransfer();
            files.forEach(file => dataTransfer.items.add(file));
            fileInput.files = dataTransfer.files;
            handleFileSelect({ target: fileInput });
        }
    };

    const deleteImage = (id) => {
        setImages(prev => prev.filter(img => img.id !== id));
        setError('');
        setSuccess('');
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <div className="image-container">
            <h2 className="image-section-title">Upload Your Book Artwork</h2>
            
            <div 
                className="file-upload-zone"
                onClick={handleFileClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                style={{ cursor: 'pointer' }}
            >
                <div className="upload-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                </div>
                <div className="upload-text">Drag & drop your images here or click to browse</div>
                <div className="upload-hint">JPG, PNG, WebP (Max 20MB each)</div>
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp,.gif"
                    onChange={handleFileSelect}
                />
            </div>

            {error && <div className="upload-error">⚠️ {error}</div>}
            {success && <div className="upload-success">✓ {success}</div>}

            {images.length > 0 && (
                <div style={{ marginTop: '32px' }}>
                    <h3 className="image-section-title" style={{ fontSize: '18px', marginBottom: '16px' }}>
                        Uploaded Images ({images.length})
                    </h3>
                    <div className="preview-grid">
                        {images.map(image => (
                            <div key={image.id} className="preview-item image-card-depth">
                                <img src={image.src} alt={image.name} />
                                <button
                                    className="preview-delete-btn"
                                    onClick={() => deleteImage(image.id)}
                                    title={`Delete ${image.name}`}
                                >
                                    ×
                                </button>
                                <div style={{ 
                                    position: 'absolute', 
                                    bottom: '4px', 
                                    left: '4px', 
                                    fontSize: '10px',
                                    background: 'rgba(0,0,0,0.6)',
                                    color: 'white',
                                    padding: '2px 4px',
                                    borderRadius: '3px',
                                    opacity: 0,
                                    transition: 'opacity 0.2s'
                                                                }} 
                                                                onMouseEnter={e => e.target.style.opacity = '1'}
                                                                onMouseLeave={e => e.target.style.opacity = '0'}
                                                                >
                                                                    {formatFileSize(image.size)}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                }
