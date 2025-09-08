export default function Hero() {
     return (
    <section className="bg-gray-50">
      <div className="container mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Discover Our Premium <span className="text-indigo-600">Products</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Shop the best quality items at affordable prices. Designed to meet your needs with style and comfort.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#products"
              className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              Shop Now
            </a>
            <a
              href="#learn-more"
              className="px-6 py-3 rounded-2xl border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0 flex justify-center">
          <img
            src="https://i.postimg.cc/qMvwC7sH/front-view-fashion-designers-working-atelier-with-laptop.jpg" 
            alt="Product Showcase"
            className="w-3/4 lg:w-full rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
