import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-900">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} MC Pro Portfolio. All rights
          reserved. <br />
          Built with Hanstechno
        </p>
      </div>
    </footer>
  );
};

export default Footer;
