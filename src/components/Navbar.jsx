function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Diwash Subba</h2>
      <div style={styles.links}>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 10%",
    background: "#020617",
    position: "sticky",
    top: 0,
  },
  logo: {
    color: "#38bdf8",
  },
  links: {
    display: "flex",
    gap: "20px",
  },
};

export default Navbar;
