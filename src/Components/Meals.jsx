import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';

function Meals() {
  const [isActive, setIsActive] = useState("all");
  const [mealList, setMealList] = useState([]);



  // Get All Meals
  async function getAllMeals() {
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=`)
    const data = response.data.meals
    console.log(data)
    setMealList(data)
  }

  // Get Meals by category
  async function getMealByCategory(meal) {
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${meal}`)
    const data = response.data.meals
    console.log(data)
    setMealList(data)
  }


  useEffect(() => {
    getAllMeals()
  }, [])


  return (
    <div className='meals py-3 px-10'>

      <h2 className='text-4xl font-bold bg-linear-to-r from-[#EF8D2A] to-[#CF2537] bg-clip-text text-transparent'>Learn, Cook, Eat Your Food</h2>

      <ul className='my-5 flex flex-wrap items-center gap-5'>
        <li onClick={() => { setIsActive("all"); getAllMeals() }} className={`${isActive === "all" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>All</li>
        <li onClick={() => { setIsActive("beef"); getMealByCategory("Beef") }} className={`${isActive === "beef" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Beef</li>
        <li onClick={() => { setIsActive("breakFast"); getMealByCategory("BreakFast") }} className={`${isActive === "breakFast" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>BreakFast</li>
        <li onClick={() => { setIsActive("chicken"); getMealByCategory("Chicken") }} className={`${isActive === "chicken" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Chicken</li>
        <li onClick={() => { setIsActive("dessert"); getMealByCategory("Dessert") }} className={`${isActive === "dessert" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Dessert</li>
        <li onClick={() => { setIsActive("goat"); getMealByCategory("Goat") }} className={`${isActive === "goat" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Goat</li>
        <li onClick={() => { setIsActive("lamb"); getMealByCategory("Lamb") }} className={`${isActive === "lamb" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Lamb</li>
        <li onClick={() => { setIsActive("miscellaneous"); getMealByCategory("Miscellaneous") }} className={`${isActive === "miscellaneous" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Miscellaneous</li>
        <li onClick={() => { setIsActive("pasta"); getMealByCategory("Pasta") }} className={`${isActive === "pasta" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Pasta</li>
        <li onClick={() => { setIsActive("park"); getMealByCategory("Park") }} className={`${isActive === "park" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Park</li>
        <li onClick={() => { setIsActive("seafood"); getMealByCategory("Seafood") }} className={`${isActive === "seafood" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Seafood</li>
        <li onClick={() => { setIsActive("side"); getMealByCategory("Side") }} className={`${isActive === "side" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Side</li>
        <li onClick={() => { setIsActive("starter"); getMealByCategory("Starter") }} className={`${isActive === "starter" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Starter</li>
        <li onClick={() => { setIsActive("vegan"); getMealByCategory("Vegan") }} className={`${isActive === "vegan" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Vegan</li>
        <li onClick={() => { setIsActive("vegetarian"); getMealByCategory("Vegetarian") }} className={`${isActive === "vegetarian" && "bg-black text-white"}  w-fit h-auto py-2 px-4 rounded-xl text-gray-700 font-medium cursor-pointer border border-gray-400`}>Vegetarian</li>
      </ul>

      {/* Show Data */}
      <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-15 mt-20'>
        {
          mealList.map((product) => {
            return (
              <div key={product.idMeal} className='group hover:scale-110 transition-all duration-700 p-12 bg-white text-center rounded-2xl'>
                <img src={product.strMealThumb} alt='meal image' className='group-hover:rotate-360 transition-all duration-700  w-full rounded-full -translate-y-20' />
                <h3 className='font-semibold -mt-12 font-Pacifico tracking-wider text-xl'>{product.strMeal.split(" ",2).join(" ")}</h3>
                {product.strArea &&
                  <h5 className='flex justify-center items-center gap-2 text-emerald-600'><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM4 12c0-.899.156-1.762.431-2.569L6 11l2 2v2l2 2 1 1v1.931C7.061 19.436 4 16.072 4 12zm14.33 4.873C17.677 16.347 16.687 16 16 16v-1a2 2 0 0 0-2-2h-4v-3a2 2 0 0 0 2-2V7h1a2 2 0 0 0 2-2v-.411C17.928 5.778 20 8.65 20 12a7.947 7.947 0 0 1-1.67 4.873z"></path></svg>{product.strArea}</h5>
                }
                <NavLink to={`/meal-details/${product.idMeal}`} className="bg-[#21BA75] text-white rounded-xl py-2 px-5 block mt-4">View Recipe</NavLink>
              </div>
            )
          })
        }
      </div>
      {/* Show Data */}

    </div>
  )
}

export default Meals