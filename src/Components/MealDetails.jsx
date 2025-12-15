import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MealDetails() {
  const {id} = useParams()
  const [meal,setMeal] = useState({});

  async function getMeal() {
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    const data = response.data.meals[0];
    console.log(data)
    setMeal(data)
  }

  useEffect(() => {
    getMeal()
  }, [])



  return (
    <div className='py-12 px-12'>
      <h2 className="text-3xl font-bold mb-10">{meal.strMeal}</h2>
      {/* Show Meal */}
      <div className="grid lg:grid-cols-3 gap-5 items-start">
        {/* Image */}
        <div>
          <img src={meal.strMealThumb} alt="meal image w-full" />
          <div className="flex items-center justify-center gap-5 mt-5">
            <button onClick={() => {window.open(meal.strYoutube, "_blank")}} className="py-2 px-4 rounded-md bg-red-700 text-white cursor-pointer">Youtube</button>
            <button className="py-2 px-4 rounded-md bg-green-700 text-white cursor-pointer">Source</button>
          </div>
        </div>
        {/* Meal Description */}
        <p>{meal.strInstructions}</p>

        {/* Ingredients */}
        <div className="bg-white h-auto py-3 px-5">
          <h2 className="border-b-4 border-gray-400 text-xl font-bold text-center">Ingredients</h2>
          <ul className="py-5 flex flex-col gap-5">
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">soy sauce: {meal.strMeasure1}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">water:: {meal.strMeasure2}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">brown sugar:: {meal.strMeasure3}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">ground ginger: {meal.strMeasure4}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">minced garlic: {meal.strMeasure5}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">cornstarch: {meal.strMeasure6}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">chicken breasts: {meal.strMeasure7}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">stir-fry vegetables: {meal.strMeasure8}</li>
            <li className="font-semibold border-b border-gray-400 last-of-type:border-b-0 pb-2">brown rice: {meal.strMeasure9}</li>
          </ul>
        </div>

      </div>
      {/* Show Meal */}
    </div>
  )
}

export default MealDetails