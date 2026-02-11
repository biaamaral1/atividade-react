import { useState } from 'react';
import listaAlunosRaw from './assets/alunos.json';
import AlunoCard from './compactos/AlunoCard/AlunoCard';
import './App.css';

interface Aluno {
  nome: string;
  idade: number;
  curso: string;
}

function App() {
  const [pesquisa, setPesquisa] = useState('');
  const listaAlunos = listaAlunosRaw as Aluno[];

  // 1. Quantidade total fixa (sempre 30)
  const totalGeral = listaAlunos.length;

  // 2. Filtro dinâmico para a pesquisa
  const alunosFiltrados = listaAlunos.filter((aluno) =>
    aluno.curso.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Sistema Acadêmico</h1>

        {/* EXIBIÇÃO NO TOPO: Quantidade total de alunos */}
        <div className="status-topo">
          <p className="total-geral">
            Total de Alunos Matriculados: <span>{totalGeral}</span>
          </p>
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Filtrar por curso..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
      </header>

      <main className="lista-alunos">
        {alunosFiltrados.map((aluno, index) => (
          <AlunoCard key={index} dados={aluno} />
        ))}
      </main>
    </div>
  );
}

export default App;