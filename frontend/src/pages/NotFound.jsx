import { Link } from "react-router-dom";
import { Aperture } from "lucide-react";
import Button from "../components/Button.jsx";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <Aperture className="h-10 w-10 text-mist" aria-hidden="true" />
      <h1 className="font-display text-3xl font-semibold">Overexposed</h1>
      <p className="max-w-xs text-sm text-mist">
        This frame doesn't exist. Let's get you back to the contact sheet.
      </p>
      <Link to="/">
        <Button>Back to the sheet</Button>
      </Link>
    </div>
  );
}
