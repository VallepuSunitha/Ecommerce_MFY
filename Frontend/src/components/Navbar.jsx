// import { Link } from "react-router-dom";
// import { useContext , useState } from "react";
// import { CartContext } from "../context/CartContext";
// import { WishlistContext } from "../context/WishlistContext";
// import { useNavigate } from "react-router-dom";

// function Navbar() {

//   const { cart } = useContext(CartContext);
//   const token = localStorage.getItem("token")
//   const [search, setSearch] = useState("");
//   const { wishlist } = useContext(WishlistContext);
//   const navigate = useNavigate();


//   function handleLogout() {
//   localStorage.removeItem("token")
//   window.location.href = "/login"
//   }

//   return (
//     <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
//       <h1 className="text-2xl font-bold">
//         MadeForYou 🛍️
//       </h1>
      
//     <div className="flex items-center gap-6">

//   {/* Search Bar */}
//   <input
//     type="text"
//     placeholder="Search products..."
//     value={search}
//     onChange={(e) => {
//     const value = e.target.value;
//     setSearch(value);
//     navigate(`/products?search=${value}`);
//     }}
//       className="px-3 py-1 rounded text-white"
//   />



//       <Link to="/" className="hover:text-yellow-400">
//         Home
//       </Link>

//       <Link to="/products" className="hover:text-yellow-400">
//         Products
//       </Link>

//       {token ?(<>
//       <Link to="/cart" className="hover:text-yellow-400">Cart ({cart.length})</Link>
//       <Link to="/wishlist" className="hover:text-yellow-400">Wishlist ❤️ ({wishlist.length})</Link> 
//       <Link to="/my-orders" className="hover:text-yellow-400">My Orders</Link>
//        {localStorage.getItem("token") && (
//       <Link to="/profile" className="hover:text-yellow-400">Profile</Link>
//        )}
//       <button onClick={handleLogout} className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600" >Logout</button>
//       </>):(
//     <div className="flex gap-2">
//       <Link
//     to="/login"
//     className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
//   >
//     Login
//   </Link>

//   <Link
//     to="/register"
//     className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
//   >
//     Register
//   </Link>
// </div>
//       )}
      
//      </div>
//     </nav>
//   );
// }

// export default Navbar;



import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  function handleSearch(e) {
    const value = e.target.value;
    setSearch(value);
    navigate(`/products?search=${value}`);
  }

  const linkStyle =
    "hover:text-yellow-400 transition duration-200 py-2";

  return (
    <nav className="bg-gray-900 text-white shadow-lg w-full">
      <div className="max-w-full mx-auto px-4 sm:px-6 py-3">

        {/* Main Navbar */}
        <div className="flex items-center justify-between gap-3">

          {/* Logo */}
          <Link to="/" className="text-xl sm:text-2xl font-bold whitespace-nowrap">
            SV Elegance 🛍️
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">

            {/* Search */}
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={handleSearch}
              className="w-36 xl:w-44 px-3 py-2 rounded text-black outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <Link to="/" className={linkStyle}>Home</Link>
            <Link to="/products" className={linkStyle}>Products</Link>

            {token ? (
              <>
                <Link to="/cart" className={linkStyle}>
                  Cart ({cart.length})
                </Link>

                <Link to="/wishlist" className={linkStyle}>
                  Wishlist ❤️ ({wishlist.length})
                </Link>

                <Link to="/my-orders" className={linkStyle}>
                  My Orders
                </Link>

                <Link to="/profile" className={linkStyle}>
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 whitespace-nowrap"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
                  Login
                </Link>

                <Link to="/register" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-3xl px-2"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile / Tablet Navigation */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-3 mt-4 pb-3 border-t border-gray-700 pt-4">

            {/* Search */}
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={handleSearch}
              className="w-full px-3 py-2 rounded text-black outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <Link to="/" onClick={() => setMenuOpen(false)} className={linkStyle}>
              Home
            </Link>

            <Link to="/products" onClick={() => setMenuOpen(false)} className={linkStyle}>
              Products
            </Link>

            {token ? (
              <>
                <Link to="/cart" onClick={() => setMenuOpen(false)} className={linkStyle}>
                  Cart ({cart.length})
                </Link>

                <Link to="/wishlist" onClick={() => setMenuOpen(false)} className={linkStyle}>
                  Wishlist ❤️ ({wishlist.length})
                </Link>

                <Link to="/my-orders" onClick={() => setMenuOpen(false)} className={linkStyle}>
                  My Orders
                </Link>

                <Link to="/profile" onClick={() => setMenuOpen(false)} className={linkStyle}>
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bg-blue-500 px-4 py-2 rounded text-center flex-1"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="bg-green-500 px-4 py-2 rounded text-center flex-1"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
