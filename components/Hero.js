export default function Hero({title, subtitle, ctaText, ctaHref}) {
  return (
    <section className="relative bg-gray-100">
      <div className="container mx-auto px-4 py-20 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{title}</h1>
          <p className="mb-6 text-lg">{subtitle}</p>
          <a href={ctaHref} className="inline-block px-6 py-3 bg-black text-white rounded">
            {ctaText}
          </a>
        </div>
        <div className="lg:w-1/2 mt-8 lg:mt-0">
          <div className="w-full h-64 bg-gray-300 rounded-lg flex items-center justify-center">Hero image</div>
        </div>
      </div>
    </section>
  );
}
