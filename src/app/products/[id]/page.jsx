export default function Products({ params }) {
  const data = [
    {
      id: 1,
      name: "Wireless Headphones",
      description:
        "Our Wireless Headphones are designed to deliver an immersive audio experience with crystal-clear sound quality, deep bass, and active noise cancellation. Built with lightweight yet durable materials, these headphones are perfect for long listening sessions at home, work, or while traveling. With 30 hours of battery life on a single charge, you can enjoy uninterrupted music, podcasts, or calls throughout your day. The ergonomic ear cups ensure a comfortable fit, while the foldable design makes them easy to carry in your bag. They also feature touch controls for volume adjustment, track skipping, and call management, allowing you to stay connected without reaching for your phone. Compatible with all major devices via Bluetooth 5.0, these headphones provide a stable connection and low latency for streaming and gaming. The built-in microphone ensures crystal-clear calls, even in noisy environments, thanks to its noise suppression technology. Whether you are commuting, working out, or relaxing, these headphones adapt to your lifestyle effortlessly. For professionals, the headphones support multipoint connectivity, so you can pair them with both your laptop and smartphone simultaneously. Stylish, modern, and available in multiple colors, these headphones are not just about sound but also about making a fashion statement. If you're looking for the perfect combination of sound quality, comfort, and advanced features, our Wireless Headphones are your ideal choice.",
      price: 129.99,
      price: 129.99,
      category: "Electronics",
      image:
        "https://i.postimg.cc/6Qzr63wT/headphones-with-minimalist-monochrome-background.jpg",
    },
    {
      id: 2,
      name: "Smart Watch",
      description: "Track your fitness, sleep, and notifications with style.",
      price: 199.99,
      category: "Wearables",
      image:
        "https://i.postimg.cc/DfWByqNG/smartwatch-screen-digital-device.jpg",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      description: "Portable speaker with deep bass and 12 hours of playtime.",
      price: 79.99,
      category: "Electronics",
      image: "https://i.postimg.cc/W4kYY0Pg/still-life-tech-device.jpg",
    },
    {
      id: 4,
      name: "Running Shoes",
      description:
        "Lightweight and comfortable running shoes for all-day wear.",
      price: 89.99,
      category: "Sportswear",
      image: "https://i.postimg.cc/Qt4BB46r/jumping-legs-smoke.jpg",
    },
    {
      id: 5,
      name: "Backpack",
      description:
        "Durable backpack with multiple compartments for everyday use.",
      price: 59.99,
      category: "Accessories",
      image:
        "https://i.postimg.cc/xdb50mg5/brown-canvas-camera-bag-with-smart-phone-side-pocket-ground.jpg",
    },
    {
      id: 6,
      name: "Sunglasses",
      description: "Polarized sunglasses with UV protection.",
      price: 39.99,
      category: "Fashion",
      image:
        "https://i.postimg.cc/9XTnV6zT/glasses-with-slightly-rounded-frame.jpg",
    },
  ];

  const id = params.id;
  const singleData = data.find((d) => d.id == id);
  return (
    <div className="w-11/12 mx-auto flex flex-col md:flex-row  gap-20 p-5 border-2 border-blue-300 m-5">
      <div className="w-58 ">
        <img src={singleData.image} className=" object-cover rounded-2xl" alt="product_imge" />
      </div>
      <div>
        <p className="font-bold text-4xl my-5">{singleData.name}</p>
        <p>{singleData.description}</p>
        <p><span className="font-bold ">Price</span>:{singleData.price}</p>
      </div>
    </div>
  );
}
