import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section style={styles.hero}>
      <div>
        <h1>Hi, I'm Diwash 👋</h1>
        <p>Aspiring Software Developer</p>
        <p>I am a 2nd year student at Medhavi Skills University pursuing BCA in Software Development and I 
            build clean and simple web applications using React.</p>
      </div>

      <img src={profile} alt="Profile" style={styles.image} />
    </section>
  );
}

const styles = {
  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
  },
  image: {
    width: "220px",
    height: "220px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #38bdf8",
  },
};

export default Hero;
