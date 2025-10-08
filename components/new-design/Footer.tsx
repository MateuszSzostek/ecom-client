import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-6 gap-8 text-sm">
        {/* Brand info */}
        <div className="sm:col-span-2">
          <div className="text-xl font-bold text-blue-600">Brand</div>
          <p className="text-gray-600 mt-2">
            Best information about the company gies here but now lorem ipsum is
          </p>
          <div className="flex gap-3 mt-4 text-gray-500">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-2">About</h3>
          <ul className="space-y-1 text-gray-600">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Partnership</h3>
          <ul className="space-y-1 text-gray-600">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Information</h3>
          <ul className="space-y-1 text-gray-600">
            <li>Help Center</li>
            <li>Money Refund</li>
            <li>Shipping</li>
            <li>Contact us</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">For users</h3>
          <ul className="space-y-1 text-gray-600">
            <li>Login</li>
            <li>Register</li>
            <li>Settings</li>
            <li>My Orders</li>
          </ul>
        </div>

        {/* App download */}
        <div>
          <h3 className="font-semibold mb-2">Get app</h3>
          <div className="flex flex-col gap-2">
            <img src="/appstore.png" alt="App Store" className="w-32" />
            <img src="/googleplay.png" alt="Google Play" className="w-32" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t py-4 text-center text-sm text-gray-500">
        © 2023 Ecommerce.
      </div>
    </footer>
  );
}
