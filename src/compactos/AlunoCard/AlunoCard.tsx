type AlunoCardProps = {
    nome: string,
    idade: number,
    curso: string
}

export function AlunoCard({ nome, idade, curso }: AlunoCardProps) {
    return(
        <section> {/*Fragmento*/}
           <h2>{nome}</h2>
           <p>Idade: {idade}</p>
           <p>Curso: {curso}</p>
        </section>
    );
}





