import { useState } from "react";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { UtilityNav } from "./UtilityNav";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [utilityMenuOpen, setUtilityMenuOpen] = useState(false);

  const toggleMainMenu = () => {
    setMobileMenuOpen((prev) => {
      if (!prev) setUtilityMenuOpen(false); // close UtilityNav when MainNav opens
      return !prev;
    });
  };

  const toggleUtilityMenu = () => {
    setUtilityMenuOpen((prev) => {
      if (!prev) setMobileMenuOpen(false); // close MainNav when UtilityNav opens
      return !prev;
    });
  };

  return (
    <header className="bg-white shadow-lg z-30 border-b border-[#e5e7eb]/20 sticky top-0 w-full">
      <div className="container mx-auto px-2 py-1 flex justify-between items-center">
        <Logo onMenuToggle={toggleMainMenu} />
        <MainNav mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>

      {/* Utility Navigation below main header */}
      <UtilityNav isOpen={utilityMenuOpen} onToggle={toggleUtilityMenu} />
    </header>
  );
};