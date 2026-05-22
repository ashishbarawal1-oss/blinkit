import React from 'react';

const Footer = () => {
  const footerData = [
    {
      title: "Useful Links",
      links: ["Blog", "Privacy", "Terms", "FAQs", "Security", "Contact"]
    },
    {
      title: "Categories",
      links: ["Vegetables & Fruits", "Cold Drinks & Juices", "Bakery & Biscuits", "Dry Fruits, Masala & Oil", "Paan Corner"]
    },
    {
      title: "Dairy & Breakfast",
      links: ["Instant & Frozen Food", "Sweet Tooth", "Sauces & Spreads", "Organic & Premium", "Baby Care"]
    },
    {
      title: "Household Essentials",
      links: ["Cleaning Essentials", "Pet Care", "Fashion & Accessories", "Books", "E-Gift Cards"]
    },
    {
      title: "Quick Links",
      links: ["Munchies", "Tea, Coffee & Milk Drinks", "Atta, Rice & Dal", "Chicken, Meat & Fish", "Toys & Games"]
    }
  ];

  return (
    <footer className="bg-white border-t border-gray-100 mt-12 py-10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        
        {/* Links Grid: Mobile par 2 columns, Desktop par 5 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-4 mb-12">
          {footerData.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold text-[#1f1f1f] mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a 
                      href="#" 
                      className="text-[#666] text-[13px] hover:text-green-600 transition-all duration-200 block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="border-gray-100 mb-8" />

        {/* Bottom Section: Logo, Rights, Apps, and Social */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 pb-6">
          
          {/* Copyright Text */}
          <div className="text-[13px] text-gray-500 text-center lg:text-left order-3 lg:order-1">
            © Blink Commerce Private Limited, 2016-2026
          </div>

          {/* Download Apps */}
          <div className="flex flex-col sm:flex-row items-center gap-4 order-1 lg:order-2">
            <span className="font-bold text-[14px] text-gray-700">Download App</span>
            <div className="flex gap-3">
              <a href="#" className="transition-transform hover:scale-105">
                <img src="https://blinkit.com/d61019073b700ca49d22.png" alt="Play Store" className="h-9 w-auto" />
              </a>
              <a href="#" className="transition-transform hover:scale-105">
                <img src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="App Store" className="h-9 w-auto" />
              </a>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex gap-4 order-2 lg:order-3">
            {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
              <a 
                key={social}
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-green-600 transition-colors duration-300 shadow-sm"
              >
                <i className={`fa-brands fa-${social === 'twitter' ? 'x-twitter' : social} text-lg`}></i>
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;