import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Certifications", "/certifications"],
  ["Skills", "/skills"],
  ["Portfolio", "/portfolio"],
  ["Journey", "/journey"],
  ["Contact", "/contact"],
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Tom Helmy home">
          <span className="brand-mark">TH</span>
          <span>Tom Helmy</span>
        </Link>
        <nav aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
