type ImageItem = {
  url: string;
  alt: string;
  title?: string;
  photographer?: string;
  photographerUrl?: string;
};

type ImageGalleryProps = {
  query: string;
  images: ImageItem[];
  count: number;
};

export const ImageGallery = ({ query, images, count }: ImageGalleryProps) => {
  return (
    <div className="image-gallery">
      <div className="image-gallery-header">
        <span className="image-icon">🖼️</span>
        <div>
          <h3>Images for "{query}"</h3>
          <p className="image-count">{count} image{count !== 1 ? 's' : ''} found</p>
        </div>
      </div>
      <div className="image-grid">
        {images.map((image, index) => (
          <div key={index} className="image-item">
            <div className="image-wrapper">
              <img
                src={image.url}
                alt={image.alt || `Image ${index + 1} for ${query}`}
                loading="lazy"
                onError={(e) => {
                  // Fallback if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/800x600/667eea/ffffff?text=${encodeURIComponent(query)}`;
                }}
              />
            </div>
            <div className="image-info">
              {image.title && (
                <div className="image-title">{image.title}</div>
              )}
              {image.photographer && (
                <div className="image-photographer">
                  Photo by{' '}
                  {image.photographerUrl ? (
                    <a href={image.photographerUrl} target="_blank" rel="noopener noreferrer" className="photographer-link">
                      {image.photographer}
                    </a>
                  ) : (
                    <span>{image.photographer}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

