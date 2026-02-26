import { useState, useEffect } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if(dark) document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="button">
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}