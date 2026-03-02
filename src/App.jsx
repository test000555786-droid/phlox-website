import React from 'react';

function App() {
  return (
    <div className="text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Header / Navbar */}
        <nav className="flex justify-between items-center py-4 mb-8">
          <div className="text-2xl font-bold text-red-500 tracking-wider">PHLOX</div>
          <div className="hidden md:flex space-x-8 text-sm font-semibold text-gray-600">
            <a href="#home" className="text-black hover:text-red-500 transition">Home</a>
            <a href="#shop" className="hover:text-red-500 transition">Shop</a>
            <a href="#about" className="hover:text-red-500 transition">About Us</a>
            <a href="#blog" className="hover:text-red-500 transition">Blog</a>
            <a href="#contact" className="hover:text-red-500 transition">Contact Us</a>
          </div>
          <div className="flex space-x-6 text-sm font-semibold items-center">
            <a href="#login" className="hover:text-red-500 transition">login</a>
            <button className="hover:scale-110 transition">🔍</button>
            <button className="hover:scale-110 transition">🛍️</button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative bg-gray-200 rounded-3xl p-10 md:p-20 flex flex-col md:flex-row items-center justify-between mb-12 overflow-hidden">
          <div className="relative z-10 md:w-1/2">
            <p className="text-lg font-semibold mb-2 text-gray-700">Beats Solo</p>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-30">Wireless</h1>
            {/* Background Large Text */}
            <h1 className="text-7xl md:text-9xl font-extrabold text-white opacity-60 absolute top-25 -z-10 tracking-widest uppercase">
              Headphone
            </h1>
            <button className="bg-red-500 text-white px-8 py-3 rounded-full font-semibold mt-6 shadow-lg hover:bg-red-600 transition">
              Shop By Category
            </button>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 relative z-10 flex justify-end">
            {/* Placeholder for Hero Image */}
            <div className="w-64 h-64 md:w-96 md:h-96">
              <img src="hp-3.png" alt="" />
            </div>
          </div>
          <div className="absolute bottom-10 right-10 text-right text-xs text-gray-500 w-64 hidden md:block">
            <p className="font-bold text-black mb-1">Description</p>
            <p>There are many variations passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 text-white">
          
          {/* Earphone (Black) */}
          <div className="bg-gray-900 rounded-2xl p-6 relative overflow-hidden h-64 group cursor-pointer">
            <p className="text-sm">Enjoy</p>
            <h3 className="text-2xl font-bold mb-1">With</h3>
            <h2 className="text-4xl font-extrabold text-gray-700 opacity-50 uppercase">Earphone</h2>
            <button className="bg-red-500 px-6 py-2 rounded-full text-sm mt-4 relative z-10 group-hover:bg-white group-hover:text-red-500 transition">Browse</button>
            <div className="absolute right-[-80px] top-[-140px] w-82 h-32 ">
              <img src="ep-1.png" alt="" className='w-202'/></div>
          </div>

          {/* Smartwatch (Yellow) */}
          <div className="bg-yellow-400 rounded-2xl p-6 relative overflow-hidden h-64 group cursor-pointer">
            <p className="text-sm">New</p>
            <h3 className="text-2xl font-bold mb-1">Wear</h3>
            <h2 className="text-4xl font-extrabold text-yellow-600 opacity-50 uppercase">Gadget</h2>
            <button className="bg-white text-yellow-500 px-6 py-2 rounded-full text-sm mt-4 relative z-10 group-hover:bg-gray-900 group-hover:text-white transition">Browse</button>
            <div className="absolute right-[-20px] top-10 w-62 h-32 ">
              <img src="accs-1.png" alt="" /></div>
          </div>

          {/* Laptop (Red, spans 2 cols) */}
          <div className="bg-red-500 rounded-2xl p-6 relative overflow-hidden h-64 md:col-span-2 flex items-center group cursor-pointer">
            <div className="z-10">
              <p className="text-sm">Trend</p>
              <h3 className="text-2xl font-bold mb-1">Devices</h3>
              <h2 className="text-5xl font-extrabold text-red-700 opacity-50 uppercase">Laptop</h2>
              <button className="bg-white text-red-500 px-6 py-2 rounded-full text-sm mt-4 group-hover:bg-gray-900 group-hover:text-white transition">Browse</button>
            </div>
            <div className="absolute right-[30px] top-[20px] w-74 h-48 "><img src="lp-1.png" alt="" /></div>
          </div>

          {/* Console (Light Gray, spans 2 cols) */}
          <div className="bg-gray-200 text-black rounded-2xl p-6 relative overflow-hidden h-64 md:col-span-2 flex items-center group cursor-pointer">
            <div className="z-10">
              <p className="text-sm">Best</p>
              <h3 className="text-2xl font-bold mb-1">Gaming</h3>
              <h2 className="text-5xl font-extrabold text-white uppercase drop-shadow-md">Console</h2>
              <button className="bg-red-500 text-white px-6 py-2 rounded-full text-sm mt-4 group-hover:bg-gray-900 transition">Browse</button>
            </div>
            <div className="absolute top-[10px] right-10 top-[px] w-68 h-68 ">
              <img src="gm-1.png" alt="" />
            </div>
          </div>

          {/* VR (Green) */}
          <div className="bg-green-500 rounded-2xl p-6 relative overflow-hidden h-64 group cursor-pointer">
            <p className="text-sm">Play</p>
            <h3 className="text-2xl font-bold mb-1">Game</h3>
            <h2 className="text-4xl font-extrabold text-green-700 opacity-50 uppercase">Oculus</h2>
            <button className="bg-white text-green-500 px-6 py-2 rounded-full text-sm mt-4 relative z-10 group-hover:bg-gray-900 group-hover:text-white transition">Browse</button>
            <div className="absolute right-[-70px] top-10 w-88 h-32 "><img src="vr-1.png" alt="" /></div>
          </div>

          {/* Speaker (Blue) */}
          <div className="bg-blue-500 rounded-2xl p-6 relative overflow-hidden h-64 group cursor-pointer">
            <p className="text-sm">New</p>
            <h3 className="text-2xl font-bold mb-1">Amazon</h3>
            <h2 className="text-4xl font-extrabold text-blue-700 opacity-50 uppercase">Speaker</h2>
            <button className="bg-white text-blue-500 px-6 py-2 rounded-full text-sm mt-4 relative z-10 group-hover:bg-gray-900 group-hover:text-white transition">Browse</button>
            <div className="absolute right-[-2px] top-10 w-52 h-32 "><img src="sp-1.png" alt="" /></div>
          </div>

        </div>

        {/* Features Bar */}
        <div className="flex flex-wrap justify-between items-center py-10 border-b border-gray-200 mb-12 text-sm">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <span className="text-3xl text-red-500">🚚</span>
            <div><p className="font-bold">Free Shipping</p><p className="text-gray-400 text-xs">Free Shipping On All Order</p></div>
          </div>
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <span className="text-3xl text-red-500">🛡️</span>
            <div><p className="font-bold">Money Guarantee</p><p className="text-gray-400 text-xs">30 Day Money Back</p></div>
          </div>
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <span className="text-3xl text-red-500">🎧</span>
            <div><p className="font-bold">Online Support 24/7</p><p className="text-gray-400 text-xs">Technical Support 24/7</p></div>
          </div>
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <span className="text-3xl text-red-500">💳</span>
            <div><p className="font-bold">Secure Payment</p><p className="text-gray-400 text-xs">All Cards Accepted</p></div>
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="bg-red-600 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden mb-12">
          <div className="z-10">
            <p className="text-sm font-semibold mb-2">20 % OFF</p>
            <h2 className="text-6xl md:text-8xl font-extrabold uppercase leading-none">Fine<br />Smile</h2>
            <p className="mt-4 text-sm text-red-200">15 Nov To 7 Dec</p>
          </div>
          {/* Center Floating Image */}
          <div className="absolute left-1/2 transform -translate-x-1/2 z-20 hidden md:block">
            <div className="w-80 h-80 ">
              <img src="hp-4.png" alt="" />
            </div>
          </div>
          <div className="z-10 mt-8 md:mt-0 md:text-right flex flex-col items-start md:items-end">
            <p className="text-sm font-semibold mb-2">Beats Solo Air</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Summer Sale</h2>
            <p className="text-sm max-w-xs md:ml-auto mb-6 text-red-200 text-left md:text-right">
              Company that's grown from 270 to 480 employees in the last 12 months.
            </p>
            <button className="bg-white text-red-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 hover:scale-105 transition">
              Shop
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;