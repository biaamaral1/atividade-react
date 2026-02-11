import './AlunoCard.css'; 


interface AlunoProps {
    dados: {
        id?: number;
        nome: string;
        idade: number;
        curso: string
    };
}

const AlunoCard = ({ dados }: AlunoProps) => {
    return (
        <div className="aluno-card">
            <h3>Nome: {dados.nome}</h3> {/* Exibe o nome  */}

            {/* Itens do Desafio Extra */}
            <p>Idade: {dados.idade}</p>
            <p>Curso: {dados.curso}</p>
        </div>
    );
};

export default AlunoCard;





