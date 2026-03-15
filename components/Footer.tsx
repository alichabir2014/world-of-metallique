export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">
            World of <span className="text-cyan-400">Métallique</span>
          </h3>
          <p className="text-gray-400 mb-4">Excellence in Metal Craftsmanship</p>
          <div className="border-t border-slate-800 pt-6 mt-6">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} World of Métallique. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
