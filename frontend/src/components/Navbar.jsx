import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({
  token,
  onLogout,
  user,
  onOpenAddModal,
  darkMode,
  onToggleTheme,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const bg = darkMode ? 'bg-[#171717]' : 'bg-white';
  const text = darkMode ? 'text-white' : 'text-[#171717]';
  const border = darkMode ? 'border-gray-700' : 'border-gray-200';
  const hover = darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100';

  const navLinkClass = `
    rounded-lg px-3 py-2 text-sm font-medium
    transition-colors duration-200
    hover:bg-[#F2542D]/10 hover:text-[#F2542D]
    ${text}
  `;

  const actionButtonClass = `
    rounded-lg border px-4 py-2 text-sm font-medium
    transition-colors duration-200
    ${border} ${text} ${hover}
  `;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    onLogout();
  };

  return (
    <header className={`sticky top-0 z-50 w-full border-b ${border} ${bg}`}>
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">

        {/* Logo + Brand + User Name */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2542D] text-xl font-bold text-white">
              R
            </div>

            <span className={`text-lg font-bold sm:text-xl ${text}`}>
              RentEase
            </span>
          </Link>

          {/* User name stays visible on mobile */}
          {token && user && (
            <span
              className={`max-w-[110px] truncate text-sm font-medium sm:max-w-[160px] lg:hidden ${text}`}
              title={`Hi, ${user.name || user.username || 'User'}`}
            >
              Hi, {user.name || user.username || 'User'}
            </span>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex xl:gap-4">
          <Link to="/" className={navLinkClass}>
            All Catalog
          </Link>

          <Link to="/?category=Furniture" className={navLinkClass}>
            Furniture
          </Link>

          <Link to="/?category=Appliances" className={navLinkClass}>
            Appliances
          </Link>

          {token && (
            <Link to="/my-bookings" className={navLinkClass}>
              My Bookings
            </Link>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onToggleTheme}
            className={actionButtonClass}
            aria-label="Toggle theme"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          {token ? (
            <>
              <button
                onClick={onOpenAddModal}
                className="rounded-lg bg-[#F2542D] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d94320]"
              >
                + List Product
              </button>

              <span className={`max-w-[130px] truncate text-sm font-medium ${text}`}>
                Hi, {user?.name || user?.username || 'User'}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg border border-red-500 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500 hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-[#F2542D] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d94320]"
            >
              Sign in to rent
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border lg:hidden ${border} ${text} ${hover}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navbar"
        >
          {menuOpen ? (
            <span className="text-2xl leading-none">×</span>
          ) : (
            <span className="flex flex-col gap-[5px]">
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
            </span>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-navbar"
        className={`
          overflow-hidden border-t transition-all duration-300 lg:hidden
          ${border} ${bg}
          ${
            menuOpen
              ? 'max-h-[600px] opacity-100'
              : 'max-h-0 border-t-0 opacity-0'
          }
        `}
      >
        <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          <Link to="/" onClick={closeMenu} className={navLinkClass}>
            All Catalog
          </Link>

          <Link
            to="/?category=Furniture"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Furniture
          </Link>

          <Link
            to="/?category=Appliances"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Appliances
          </Link>

          {token && (
            <Link
              to="/my-bookings"
              onClick={closeMenu}
              className={navLinkClass}
            >
              My Bookings
            </Link>
          )}

          <div className={`my-2 border-t ${border}`} />

          <button
            onClick={() => {
              onToggleTheme();
              closeMenu();
            }}
            className={`w-full rounded-lg px-3 py-3 text-left text-sm font-medium ${text} ${hover}`}
          >
            {darkMode ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
          </button>

          {token ? (
            <>
              <button
                onClick={() => {
                  closeMenu();
                  onOpenAddModal();
                }}
                className="w-full rounded-lg bg-[#F2542D] px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-[#d94320]"
              >
                + List Product
              </button>

              <button
                onClick={handleLogout}
                className="w-full rounded-lg border border-red-500 px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={closeMenu}
              className="w-full rounded-lg bg-[#F2542D] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#d94320]"
            >
              Sign in to rent
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
