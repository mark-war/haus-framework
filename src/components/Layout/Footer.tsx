export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-sm py-8 mt-16">
      <div className="container mx-auto px-4 text-center space-y-3">
        <div>
          &copy; {new Date().getFullYear()} Haus Framework. All rights reserved.
        </div>
        <div className="space-x-4">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
