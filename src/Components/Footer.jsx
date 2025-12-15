import image_logo from "../assets/logo-BfNap0Pe.png";

function Footer() {
  return (
    <div className='py-3 px-4'>

      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <img src={image_logo} alt='logo' className='w-25' />
          <span className='text-xl font-bold'>Recipe</span>
        </div>
        <span className='text-blue-700 font-bold text-2xl'>Route</span>
      </div>

      <div className='text-center border-t py-3 text-gray-700 text-sm font-semibold border-gray-200'>
        <p>© 2025 Nagy Osama™. All Rights Reserved.</p>
      </div>

    </div>
  )
}

export default Footer