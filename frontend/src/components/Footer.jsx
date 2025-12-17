export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-6 mt-0">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* Column 1 */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-lg">WheelExchange</h4>
            <p className="text-sm">
              Buy & sell cars with ease. Trusted listings, simple process, secure platform.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-lg">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/add-vehicle" className="hover:text-white">Add Vehicle</a></li>
              <li><a href="/my-vehicles" className="hover:text-white">My Vehicles</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-lg">Contact</h4>
            <ul className="space-y-1 text-sm">
              <li>Email: support@wheelexchange.com</li>
              <li>Phone: +91 80806 18203</li>
            </ul>
          </div>

        </div>

        <div className="text-center text-sm text-gray-500 mt-6 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} WheelExchange. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
