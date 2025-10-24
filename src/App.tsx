import { useEffect, useState } from "react";
import { getCharacters, type Character } from "./services/characterService";

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCharacters();
        setCharacters(data);
      } catch (error) {
        console.error("Error al obtener personajes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div
        style={{
          background: "#111827",
          height: "100vh", // 🔥 altura exacta de la pantalla
          margin: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <p>Cargando personajes...</p>
      </div>
    );

  return (
    <div
      style={{
        background: "#111827",
        minHeight: "100vh",
        padding: "2rem",
        margin: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      <h1
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "2rem",
          fontSize: "2rem",
        }}
      >
        Personajes de Rick and Morty
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))", // adaptable a pantalla
          gap: "1.5rem",
          width: "100%",
          maxWidth: "1200px",
          flexGrow: 1, // 🔥 empuja el grid a ocupar todo el espacio posible
        }}
      >
        {characters.map((char) => (
          <div
            key={char.id}
            style={{
              background: "#1f2937",
              color: "white",
              borderRadius: "1rem",
              padding: "1rem",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
            }}
          >
            <img
              src={char.image}
              alt={char.name}
              style={{
                width: "100%",
                borderRadius: "1rem",
                marginBottom: "0.5rem",
              }}
            />
            <h3 style={{ fontSize: "1.1rem" }}>{char.name}</h3>
            <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>{char.species}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

