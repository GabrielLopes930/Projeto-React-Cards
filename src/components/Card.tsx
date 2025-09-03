interface CardProps {
  nome: string;
  idade: number;
  curso: string;
  github: string;
  imagem?: string;
}

const Card = ({ nome, idade, curso, github, imagem }: CardProps) => {
  return (
    <div
      style={{
        borderRadius: "16px",
        padding: "1.2rem",
        width: "280px",
        textAlign: "center",
        boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
        background: "linear-gradient(135deg, #667eea, #764ba2)", // degradê moderno
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.6rem",
        transition: "transform 0.2s, box-shadow 0.2s",
        wordBreak: "break-word",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = "0 16px 32px rgba(0,0,0,0.25)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
      }}
    >
      {imagem && (
        <img
          src={imagem}
          alt={nome}
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "0.5rem",
            border: "2px solid #fff",
          }}
        />
      )}
      <h3 style={{ margin: 0, fontSize: "1.2rem" }}>{nome}</h3>
      <p style={{ margin: 0, fontSize: "0.95rem" }}>Idade: {idade}</p>
      <p style={{ margin: 0, fontSize: "0.95rem" }}>Curso: {curso}</p>
      <p style={{ margin: 0, fontSize: "0.95rem" }}>
        Github:{" "}
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#ffeb3b",
            textDecoration: "none",
            wordBreak: "break-all",
          }}
        >
          {github}
        </a>
      </p>
    </div>

  );
};

export default Card;
