import React from "react";

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ color: "#6366f1", fontSize: "2.5rem" }}>📚 BookTok Production</h1>
        <p style={{ color: "#64748b", fontSize: "1.2rem" }}>
          Discover, share, and review books in a social video format
        </p>
      </header>
      
      <main>
        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ color: "#1e293b", marginBottom: "1rem" }}>🔥 Trending Books</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1rem" }}>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3>The Seven Husbands of Evelyn Hugo</h3>
              <p style={{ color: "#64748b" }}>by Taylor Jenkins Reid</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
                <span>⭐ 4.8/5</span>
                <span style={{ background: "#6366f1", color: "white", padding: "0.25rem 0.5rem", borderRadius: "12px", fontSize: "0.8rem" }}>Romance</span>
              </div>
            </div>
            
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3>Project Hail Mary</h3>
              <p style={{ color: "#64748b" }}>by Andy Weir</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
                <span>⭐ 4.9/5</span>
                <span style={{ background: "#6366f1", color: "white", padding: "0.25rem 0.5rem", borderRadius: "12px", fontSize: "0.8rem" }}>Sci-Fi</span>
              </div>
            </div>
            
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3>The Midnight Library</h3>
              <p style={{ color: "#64748b" }}>by Matt Haig</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
                <span>⭐ 4.6/5</span>
                <span style={{ background: "#6366f1", color: "white", padding: "0.25rem 0.5rem", borderRadius: "12px", fontSize: "0.8rem" }}>Fiction</span>
              </div>
            </div>
          </div>
        </section>
        
        <section>
          <h2 style={{ color: "#1e293b", marginBottom: "1rem" }}>✨ Features</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
            <div style={{ background: "#f1f5f9", padding: "1.5rem", borderRadius: "8px" }}>
              <h3>📖 Book Discovery</h3>
              <p>Find your next favorite read through personalized recommendations</p>
            </div>
            <div style={{ background: "#f1f5f9", padding: "1.5rem", borderRadius: "8px" }}>
              <h3>🎥 Video Reviews</h3>
              <p>Watch and create short, engaging book reviews</p>
            </div>
            <div style={{ background: "#f1f5f9", padding: "1.5rem", borderRadius: "8px" }}>
              <h3>👥 Social Features</h3>
              <p>Connect with fellow book lovers and share your reading journey</p>
            </div>
            <div style={{ background: "#f1f5f9", padding: "1.5rem", borderRadius: "8px" }}>
              <h3>📚 Reading Lists</h3>
              <p>Create and manage your personal reading lists</p>
            </div>
          </div>
        </section>
      </main>
      
      <footer style={{ textAlign: "center", marginTop: "3rem", padding: "2rem", background: "#f8fafc", borderRadius: "8px" }}>
        <p style={{ color: "#64748b" }}>BookTok Production - Built with React & Flow Nexus</p>
        <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Deployed from GitHub Repository</p>
      </footer>
    </div>
  );
}

export default App;
