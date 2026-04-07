import Link from "next/link";

export default function Home() {
  return (
    // Container principal de toda a página
    <div>

      {/* --- CABEÇALHO --- */}
      <div>
        <div>
          <h1>
            Propriedades Matemática
          </h1>
          <Link href="https://github.com/SEU-NOME/NOME-PROJETO.git">Acessar Repositório</Link>
        </div>
      </div>

      {/* --- CONTEÚDO --- */}
      <div>
        {/* --- PRIMEIRO BLOCO --- */}
        <div>
          <h2>
            Integrantes da Equipe
          </h2>
          <ul>
            <li>Elton Ryan</li>
            <li>Emanuel Correia</li>
            <li>José Roberto</li>
            <Link href="/teste/teste">Rickelme Darlan</Link>
          </ul>
        </div>

        {/* --- SEGUNDO BLOCO --- */}
        <div>
        </div>
      </div>

      {/* --- RODAPÉ --- */}
      <div>
        <h3 className="h-30">
          Escola Técnica Estadual José Humberto de Moura Cavalcanti-2º Desenvolvimento de Sistemas "A"
        </h3>
      </div>

    </div>
  );
}
