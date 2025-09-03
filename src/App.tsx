// src/App.tsx
import Card from "./components/Card";
import { alunos } from "./data/alunos";

const App = () => {
  const [meuCard, ...outrosAlunos] = alunos;

  outrosAlunos.sort((a, b) => a.nome.localeCompare(b.nome));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        minHeight: "100vh",
        backgroundColor: "transparent", // remove o fundo atrás dos cards
        margin: 0,
        padding: "1rem",
      }}
    >
      <Card {...meuCard} />
      {outrosAlunos.map((aluno) => (
        <Card key={aluno.nome} {...aluno} />
      ))}
    </div>
  );
};

export default App;
