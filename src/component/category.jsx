import React from 'react'


export default function Card() {
 
const categories = [
  {
    id: 1,
  
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-12/paan-corner_web.png",
  },
  {
    id: 2,
    title: "Dairy, Bread & Eggs",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-2_10.png",
  },
  {
    id: 3,
    title: "Fruits & Vegetables",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-3_9.png",
  },
  {
    id: 4,
    title: "Cold Drinks & Juices",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-4_9.png",
  },
  {
    id: 5,
    title: "Snacks & Munchies",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-5_4.png",
  },
  {
    id: 6,
    title: "Breakfast & Instant Food",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-6_5.png",
  },
  {
    id: 7,
    title: "Sweet Tooth",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-7_3.png",
  },
  {
    id: 8,
    title: "Bakery & Biscuits",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-8_4.png",
  },
  {
    id: 9,
    title: "Tea, Coffee & Milk Drinks",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2025-11/Slice-7-1_0.png",
  },
  {
    id: 10,
    title: "Atta, Rice & Dal",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-10.png",
  },
  {
    id: 11,
    title: "Masala, Oil & More",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-11.png",
  },
  {
    id: 12,
    title: "Sauces & Spreads",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-12.png",
  },
  {
    id: 13,
    title: "Chicken, Meat & Fish",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-13.png",
  },
  {
    id: 14,
    title: "Organic & Healthy Living",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-14.png",
  },
  {
    id: 15,
    title: "Baby Care",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-15.png",
  },
  {
    id: 16,
    title: "Pharma & Wellness",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-16.png",
  },
  {
    id: 17,
    title: "Cleaning Essentials",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-17.png",
  },
  {
    id: 18,
    title: "Home & Office",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-18.png",
  },
  {
    id: 19,
    title: "Personal Care",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-19.png",
  },
  {
    id: 20,
    title: "Pet Care",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-20.png",
  },
];


  return (
    <div className=" max-w-7xl mx-auto mt-4">

      <div className="grid grid-cols-2 sm:grid-cols-4  lg:grid-cols-10 ">

        {categories.map((item) => (

          <div
            key={item.id}
            >
            <img
              src={item.image}
              alt={item.title}
              
            />

           </div>

        ))}

      </div>

    </div>
  );
}


