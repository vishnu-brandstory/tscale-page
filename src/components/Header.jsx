import "../styles/header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">T<span className="accent">SCALE</span></div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
        </nav>
      </div>
    </header>
  );
}
