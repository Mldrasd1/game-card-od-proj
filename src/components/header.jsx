export default function Headergamescard({ setDeficulty, setm }) {
  return (
    <header
      style={{
        width: "100%",
        padding: "16px 32px",
        textAlign: "center",
        color: "#0f0101ff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "1.5rem",
        fontWeight: "600",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
      }}
    >
      <button
        id="btn"
        onClick={() => {
          setDeficulty(null);
          setm(0);
        }}
      >
        Memory Card MLD
      </button>
    </header>
  );
}
