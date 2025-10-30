export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-amber-200 flex flex-col">
      {/* Navbar */}
      <nav className="bg-yellow-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold tracking-wide">BagZon</h1>
        <ul className="flex gap-6 text-lg">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">Login</li>
          <li className="hover:text-gray-200 cursor-pointer">Signup</li>
          <li className="hover:text-gray-200 cursor-pointer">Signin</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center py-16 px-4">
        <h2 className="text-5xl font-extrabold text-yellow-700 mb-4">
          Welcome to BagZon 🛍️
        </h2>
        <p className="text-lg max-w-2xl text-red-700"><i>
          Discover trendy, elegant, and durable bags crafted for every occasion.  
          Shop your style with BagZon — where fashion meets function.</i>
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-8 pb-16">
        {/* Bag 1 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="../../../"
            alt="Leather Handbag"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Leather Handbag</h3>
            <p className="text-gray-600 mt-1">$89.99</p>
          </div>
        </div>

        {/* Bag 2 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="https://images.unsplash.com/photo-1618354691229-947be7b1b31b?auto=format&fit=crop&w=800&q=80"
            alt="Travel Backpack"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Travel Backpack</h3>
            <p className="text-gray-600 mt-1">$119.99</p>
          </div>
        </div>

        {/* Bag 3 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="https://images.unsplash.com/photo-1618354801032-6b5b1c5d5a02?auto=format&fit=crop&w=800&q=80"
            alt="Stylish Tote"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Stylish Tote</h3>
            <p className="text-gray-600 mt-1">$74.99</p>
          </div>
        </div>

        {/* Bag 4 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="https://images.unsplash.com/photo-1624465747814-5b109097e3e1?auto=format&fit=crop&w=800&q=80"
            alt="Casual Sling Bag"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Casual Sling Bag</h3>
            <p className="text-gray-600 mt-1">$54.99</p>
          </div>
        </div>

        {/* Bag 5 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="https://images.unsplash.com/photo-1606813909699-1683e7a6e7e1?auto=format&fit=crop&w=800&q=80"
            alt="Office Laptop Bag"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Office Laptop Bag</h3>
            <p className="text-gray-600 mt-1">$99.99</p>
          </div>
        </div>

        {/* Bag 6 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
            alt="Luxury Shoulder Bag"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-semibold text-yellow-700">Luxury Shoulder Bag</h3>
            <p className="text-gray-600 mt-1">$149.99</p>
          
            </div>
            
          </div>
          
        </div>
        
      </div>
    
  );
}
