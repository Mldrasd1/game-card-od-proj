export default function Greeting({ setDeficulty }) {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "wihite",
        }}
      >
        <div
          style={{
            padding: "40px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            textAlign: "center",
            minWidth: "400px",
            maxWidth: "90%",
            color: "#fff",
          }}
        >
          <h2
            style={{
              fontSize: "1.8rem",
              marginBottom: "8px",
              fontWeight: "600",
            }}
          >
            Welcome to Memory Card MLD !
          </h2>

          <h3
            style={{
              fontSize: "1.1rem",
              marginBottom: "30px",
              fontWeight: "400",
            }}
          >
            Choose difficulty
          </h3>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexDirection: "column",
            }}
          >
            <button
              style={{
                padding: "12px 24px",
                fontSize: "1rem",
                backgroundColor: "#48bb78",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "500",
                minWidth: "80px",
              }}
              onClick={() => {
                setDeficulty("easy");
              }}
            >
              Easy
            </button>

            <button
              style={{
                padding: "12px 24px",
                fontSize: "1rem",
                backgroundColor: "#ed8936",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "500",
                minWidth: "80px",
              }}
              onClick={() => {
                setDeficulty("medium");
              }}
            >
              Medium
            </button>

            <button
              style={{
                padding: "12px 24px",
                fontSize: "1rem",
                backgroundColor: "#f56565",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "500",
                minWidth: "80px",
              }}
              onClick={() => {
                setDeficulty("hard");
              }}
            >
              Hard
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
