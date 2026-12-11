const images = [
  { src: '/images/gallery-1.svg', alt: 'Абстрактный пейзаж с горами' },
  { src: '/images/gallery-2.svg', alt: 'Геометрическая композиция из кругов' },
  { src: '/images/gallery-3.svg', alt: 'Волнообразный градиент' },
]

function ImageGallery() {
  return (
    <section className="card">
      <div className="gallery">
        {images.map((image) => (
          <img key={image.src} src={image.src} alt={image.alt} />
        ))}
      </div>
    </section>
  )
}

export default ImageGallery
