export const Footer = () => {
  return (
    <footer className="w-full bg-gray-50 border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">© Elbek Damirov</div>

          <div className="flex items-center gap-4">
            <a href="/" className="text-sm hover:underline">
              Home
            </a>
            <a href="/users" className="text-sm hover:underline">
              Users
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
