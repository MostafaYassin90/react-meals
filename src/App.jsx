import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Components/Layout';
import Meals from './Components/Meals';
import MealDetails from './Components/MealDetails';


const router = createBrowserRouter([
  {
    path: "/", element: <Layout />, children: [
      { index: true, element: <Meals /> },
      { path: "/meal-details/:id", element: <MealDetails /> },
    ]
  }
], {basename: "/react-meals"})

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
