export default function Footer() {
  const sections = ['Dummy Links', 'Dummy Links', 'Dummy Links', 'Dummy Links', 'Dummy Links'];

  return (
    <div className="main-footer" id="footer">
      <div className="footer-inner">
        {sections.map((title, idx) => (
          <div className="footer-content" key={idx}>
            <h1>{title}</h1>
            <div className="link">
              {[...Array(5)].map((_, i) => (
                <a href="#" key={i}>Home</a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
