// useState é a "ferramenta" do React que dá MEMÓRIA a um componente.
import { useState } from 'react'
import filmes from '../data/filmes'

// CartaoFilme mostra UM único filme, recebido de fora pelas props.
function CartaoFilme({ filme }) {
  // ESTADO (useState)
  // -----------------
  // "assistido" guarda o valor atual (começa igual ao filme.assistido).
  // "setAssistido" é a única forma correta de mudar esse valor.
  // Deixamos o estado aqui dentro para cada cartão cuidar do seu próprio botão.
  const [assistido, setAssistido] = useState(filme.assistido)
  const [mostrarAno, setMostrarAno] = useState(true)
  const [curtidas, setCurtidas] = useState(0)

  // Inverte o valor: se era true vira false, se era false vira true.
  function alternarAssistido() {
    setAssistido(!assistido)
  }

  function alternarAno() {
    setMostrarAno(!mostrarAno)
  }

  function curtirFilme() {
    setCurtidas(curtidas + 1)
  }

  // O return DEVE ficar dentro da função CartaoFilme
  return (
    <div className="cartao">
      <h2 className="cartao-titulo">{filme.titulo}</h2>
      
      {/* Exibe o ano apenas se "mostrarAno" for true */}
      {mostrarAno && <p className="cartao-ano">Ano: {filme.ano}</p>}

      {/* Mostramos um texto diferente dependendo do estado "assistido". */}
      <p className="cartao-status">
        {assistido ? 'Assistido' : 'Não assistido'}
      </p>
      
      <p className="cartao-filme">Nota: {filme.nota}</p>

      <button className="cartao-botao" onClick={alternarAno}>
        {mostrarAno ? 'Esconder Ano' : 'Mostrar Ano'}
      </button>

      {/* Ao clicar, chamamos a função que muda o estado. */}
      <button className="cartao-botao" onClick={alternarAssistido}>
        Marcar como {assistido ? 'não assistido' : 'assistido'}
      </button>

      <div className="cartao-acoes">
        <button className="cartao-botao cartao-botao-curtir" onClick={curtirFilme}>
          Curtir
        </button>
        <span className="cartao-curtidas">{curtidas}</span>
      </div>
    </div>
  )
} // <- Fecha a função aqui!

export default CartaoFilme