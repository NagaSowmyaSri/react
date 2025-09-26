import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <p>© {new Date().getFullYear()} MyShop. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
