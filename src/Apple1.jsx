import React, { useState } from "react";

const Apple = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="w-full bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">

          {/* Apple Logo */}
          <div className="text-2xl">
            <i className="fa-brands fa-apple"></i>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-6 text-sm font-semibold">
            <li className="cursor-pointer hover:text-gray-500">Store</li>
            <li className="cursor-pointer hover:text-gray-500">Mac</li>
            <li className="cursor-pointer hover:text-gray-500">iPhone</li>
            <li className="cursor-pointer hover:text-gray-500">iPad</li>
            <li className="cursor-pointer hover:text-gray-500">Watch</li>
            <li className="cursor-pointer hover:text-gray-500">TV & Home</li>
            <li className="cursor-pointer hover:text-gray-500">
              Entertainment
            </li>
            <li className="cursor-pointer hover:text-gray-500">
              Accessories
            </li>
            <li className="cursor-pointer hover:text-gray-500">Support</li>
          </ul>

          {/* Desktop Icons */}
          <div className="hidden lg:flex gap-5 text-xl">
            <i className="fa-solid fa-magnifying-glass cursor-pointer"></i>
            <i className="fa-solid fa-bag-shopping cursor-pointer"></i>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i
              className={
                menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"
              }
            ></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t shadow-md">
            <ul className="flex flex-col items-center gap-5 py-5 font-semibold">
              <li>Store</li>
              <li>Mac</li>
              <li>iPhone</li>
              <li>iPad</li>
              <li>Watch</li>
              <li>TV & Home</li>
              <li>Entertainment</li>
              <li>Accessories</li>
              <li>Support</li>

              <div className="flex gap-6 text-xl pt-2">
                <i className="fa-solid fa-magnifying-glass"></i>
                <i className="fa-solid fa-bag-shopping"></i>
              </div>
            </ul>
          </div>
        )}
      </nav>

      {/* Offer */}
      <div className="bg-gray-100 py-4 px-4 text-center">
        <p className="text-sm md:text-lg">
          Get up to 6 months of No Cost EMI* plus up to ₹10,000 instant
          cashback‡ on selected products with eligible cards.
        </p>

        {/* Hero Section */}
        <div className="mt-8">
          <h1 className="text-4xl md:text-6xl font-bold">iPhone</h1>

          <h2 className="text-lg md:text-3xl mt-3">
            Meet the latest iPhone lineup
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <a href="https://www.apple.com/iphone/">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">
                Learn More
              </button>
            </a>

            <a href="https://www.apple.com/shop/buy-iphone">
              <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-600 hover:text-white">
                Shop iPhones
              </button>
            </a>
          </div>
        </div>

        {/* Image 1 */}
        <div className="mt-8">
          <img
            src="A1.png"
            alt="iPhone"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Image 2 */}
        <div className="mt-6">
          <img
            src="A2.png"
            alt="Apple Products"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* MacBook Air Section */}
        <div className="bg-sky-50 py-10 mt-8">
          <h1 className="text-3xl md:text-5xl font-bold">
            MacBook Air
          </h1>

          <h2 className="text-lg md:text-2xl font-semibold mt-3">
            Supercharged by M5.
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <a href="https://www.apple.com/in/macbook-air/">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">
                Learn More
              </button>
            </a>

            <a href="https://www.apple.com/in/shop/buy-mac/macbook-air">
              <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-600 hover:text-white">
                Buy
              </button>
            </a>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="text-center">
            <img
              src="A4.png"
              alt="Apple Event"
              className="w-full h-auto rounded-lg"
            />

            <a
              href="https://www.apple.com/apple-events/"
              className="text-blue-600 mt-3 inline-block"
            >
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">
              Learn More</button>
            </a>
          </div>

          <div className="text-center">
            <img
              src="A5.png"
              alt="Apple Event"
              className="w-full h-auto rounded-lg"
            />

            <a
              href="https://www.apple.com/apple-events/"
              className="text-blue-600 mt-3 inline-block"
            >
             <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">
             Learn More </button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Apple;