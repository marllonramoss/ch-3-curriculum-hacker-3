import { Skull } from "lucide-react";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <Skull className="h-6 w-6 text-primary" />
          <span>CH-3</span>
        </Link>
      </div>
    </header>
  );
};
