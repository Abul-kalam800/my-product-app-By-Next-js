import Link from "next/link"


export default function OurProducts() {
 const data = [
  {
    "id": 1,
    "name": "Wireless Headphones",
    "description": "Our Wireless Headphones are designed to deliver an immersive audio experience with crystal-clear sound quality, deep bass, and active noise cancellation. Built with lightweight yet durable materials, these headphones are perfect for long listening sessions at home, work, or while traveling. With 30 hours of battery life on a single charge, you can enjoy uninterrupted music, podcasts, or calls throughout your day. The ergonomic ear cups ensure a comfortable fit, while the foldable design makes them easy to carry in your bag. They also feature touch controls for volume adjustment, track skipping, and call management, allowing you to stay connected without reaching for your phone. Compatible with all major devices via Bluetooth 5.0, these headphones provide a stable connection and low latency for streaming and gaming. The built-in microphone ensures crystal-clear calls, even in noisy environments, thanks to its noise suppression technology. Whether you are commuting, working out, or relaxing, these headphones adapt to your lifestyle effortlessly. For professionals, the headphones support multipoint connectivity, so you can pair them with both your laptop and smartphone simultaneously. Stylish, modern, and available in multiple colors, these headphones are not just about sound but also about making a fashion statement. If you're looking for the perfect combination of sound quality, comfort, and advanced features, our Wireless Headphones are your ideal choice.",
    "price": 129.99,
    "price": 129.99,
    "category": "Electronics",
    "image": "https://i.postimg.cc/6Qzr63wT/headphones-with-minimalist-monochrome-background.jpg"
  },
  {
    "id": 2,
    "name": "Smart Watch",
    "description": "Track your fitness, sleep, and notifications with style.",
    "price": 199.99,
    "category": "Wearables",
    "image": "https://i.postimg.cc/DfWByqNG/smartwatch-screen-digital-device.jpg"
  },
  {
    "id": 3,
    "name": "Bluetooth Speaker",
    "description": "Portable speaker with deep bass and 12 hours of playtime.",
    "price": 79.99,
    "category": "Electronics",
    "image": "https://i.postimg.cc/W4kYY0Pg/still-life-tech-device.jpg"
  },
  {
    "id": 4,
    "name": "Running Shoes",
    "description": "Lightweight and comfortable running shoes for all-day wear.",
    "price": 89.99,
    "category": "Sportswear",
    "image": "https://i.postimg.cc/Qt4BB46r/jumping-legs-smoke.jpg"
  },
  {
    "id": 5,
    "name": "Backpack",
    "description": "Durable backpack with multiple compartments for everyday use.",
    "price": 59.99,
    "category": "Accessories",
    "image": "https://i.postimg.cc/xdb50mg5/brown-canvas-camera-bag-with-smart-phone-side-pocket-ground.jpg"
  },
  {
    "id": 6,
    "name": "Sunglasses",
    "description": "Polarized sunglasses with UV protection.",
    "price": 39.99,
    "category": "Fashion",
    "image": "https://i.postimg.cc/9XTnV6zT/glasses-with-slightly-rounded-frame.jpg"
  }
]


    return (
        <div className="my-20 ">
            <h2 className="text-4xl font-bold text-center mt-10 ">Our Products </h2>
            <p className="text-center w-9/12 mx-auto my-5">Our Products is the best product in the market. We provide hole sales our products we make customer quailty products what art what our client we export our product on the foregin country</p>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((product) => (
          <div
            key={product.id}
            className=" p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h2 className="text-xl font-semibold mt-4">{product.name}</h2>
            <p className=" mt-2">{product.description.split(" ").slice(0,10).join(" ")}</p>
            <p className="text-indigo-600 font-bold mt-3">${product.price}</p>
            <Link
              href={`/products/${product.id}`}
              className="mt-4 inline-block px-5 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Details
            </Link>
          </div>
        ))}
      </div>

        </div>
    )
}
