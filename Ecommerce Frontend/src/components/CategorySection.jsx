import React from 'react'
import ManCetegory from '../assets/Images/man1.png'
import WomanCetegory from '../assets/Images/woman1.jpg'
import KidCetegory from '../assets/Images/Kids1.jpg'

const categories = [
    {
        title: 'Man',
        imageUrl: ManCetegory,
    },
     {
        title: 'Woman',
        imageUrl: WomanCetegory,
    },
     {
        title: 'Kid',
        imageUrl: KidCetegory,
    },
];



const CategorySection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 ">
        {categories.map((category, index) => (
            <div key={index} className="relative h-64 transition-transform duration-300 hover:scale-105 cursor-pointer">
                <img src={category.imageUrl} alt="" className="w-full h-full object-cover rounded-lg shadow-md "/>
                <div className="absolute top-20 left-12">
                    <p className="text-xl font-bold">{category.title}</p>
                    <p className="text-gray-600">View All</p>
                </div>
            </div>
        ))}
    </div>
  )
}

export default CategorySection