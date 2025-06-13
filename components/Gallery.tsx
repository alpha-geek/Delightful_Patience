const galleryImages = [
  {
    url: "https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Facial treatment"
  },
  {
    url: "https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Nail art"
  },
  {
    url: "https://images.pexels.com/photos/3985328/pexels-photo-3985328.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Massage therapy"
  },
  {
    url: "https://images.pexels.com/photos/3985333/pexels-photo-3985333.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Beauty treatment"
  },
  {
    url: "https://images.pexels.com/photos/3985340/pexels-photo-3985340.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Spa environment"
  },
  {
    url: "https://images.pexels.com/photos/3993456/pexels-photo-3993456.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Beauty products"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take a glimpse into our beautiful studio and see our work in action
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-square bg-cover bg-center cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ backgroundImage: `url("${image.url}")` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}