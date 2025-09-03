export interface Alunos {
  nome: string;
  idade: number;
  curso: string;
  github: string;
  imagem?: string;
}

export const alunos: Alunos[] = [
  {
    nome: "Gabriel Lopes",
    idade: 21,
    curso: "Ciência da Computação",
    github: "https://github.com/GabrielLopes930",
    imagem: "https://i.pinimg.com/1200x/40/42/2f/40422f207beffab521842104974ad15b.jpg"
  },
  {
    nome: "Magno Vinicius",
    idade: 20,
    curso: "Ciência da Computação",
    github: "https://github.com/conde1212rwer",
    imagem: "https://i.pinimg.com/736x/f0/0d/28/f00d282e727bbf3cc053cf3a6d730fc2.jpg"
  },
  {
    nome: "Matheus José",
    idade: 20,
    curso: "Ciência da Computação",
    github: "",
    imagem: "https://i.pinimg.com/1200x/2c/14/3e/2c143e4be2060658c6c79e3cfa02e4e2.jpg"
  }
];
