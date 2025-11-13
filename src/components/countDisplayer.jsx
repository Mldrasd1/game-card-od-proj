export default function CountDisplayer({ count, maxcount }) {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "10px",
          right: "10px",
          padding: "10px 20px",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          color: "#fff",
          borderRadius: "8px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "1.2rem",
          zIndex: 1000,
          width: "180px",
          textAlign: "center",
        }}
      >
        Score: {count}
      </div>
      <div
        style={{
          width: "180px",
          textAlign: "center",
          position: "fixed",
          top: "70px",
          right: "10px",
          padding: "10px 20px",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          color: "#fff",
          borderRadius: "8px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "1.2rem",
          zIndex: 1000,
        }}
      >
        MAX Score: {maxcount}
      </div>
    </>
  );
}
