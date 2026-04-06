"use client";
import { useState } from "react";
import Dado from "./Dado";

export default function JogoDados() {
  const [rodada, setRodada] = useState(1);

  const [dados1, setDados1] = useState([1, 1]);
  const [dados2, setDados2] = useState([1, 1]);

  const [vezJogador, setVezJogador] = useState(1);
  const [resultadoRodada, setResultadoRodada] = useState("");

  const [pontos1, setPontos1] = useState(0);
  const [pontos2, setPontos2] = useState(0);

  function jogarDados() {
    const novoDado1 = Math.floor(Math.random() * 6) + 1;
    const novoDado2 = Math.floor(Math.random() * 6) + 1;

    if (vezJogador === 1) {
      setDados1([novoDado1, novoDado2]);
      setVezJogador(2);
    } else {
      setDados2([novoDado1, novoDado2]);

      // calcular resultado
      const soma1 = dados1[0] + dados1[1];
      const soma2 = novoDado1 + novoDado2;

      if (soma1 > soma2) {
        setResultadoRodada("Jogador 1 venceu!");
        setPontos1(pontos1 + 1);
      } else if (soma2 > soma1) {
        setResultadoRodada("Jogador 2 venceu!");
        setPontos2(pontos2 + 1);
      } else {
        setResultadoRodada("Empate!");
      }

      setVezJogador(1);
      setRodada(rodada + 1);
    }
  }

  function reiniciar() {
    setRodada(1);
    setPontos1(0);
    setPontos2(0);
    setResultadoRodada("");
    setDados1([1, 1]);
    setDados2([1, 1]);
    setVezJogador(1);
  }

  const jogoFinalizado = rodada > 5;

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎲 Jogo de Dados</h1>

      <h2>Rodada: {rodada <= 5 ? rodada : 5}</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "100px" }}>
  
  <div>
    <h3>Jogador 1</h3>
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Dado valor={dados1[0]} />
      <Dado valor={dados1[1]} />
    </div>
  </div>

  <div>
    <h3>Jogador 2</h3>
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Dado valor={dados2[0]} />
      <Dado valor={dados2[1]} />
    </div>
  </div>

</div>

      <h2>{resultadoRodada}</h2>

      {!jogoFinalizado && (
  <button
    onClick={jogarDados}
    style={{
      padding: "12px 24px",
      fontSize: "18px",
      marginTop: "20px",
      cursor: "pointer",
      backgroundColor: "#0070f3",
      color: "white",
      border: "none",
      borderRadius: "8px"
    }}
  >
    🎲 {vezJogador === 1 ? "Jogar Jogador 1" : "Jogar Jogador 2"}
  </button>
)}

      {jogoFinalizado && (
        <>
          <h2>
            {pontos1 > pontos2
              ? "Jogador 1 venceu o jogo!"
              : pontos2 > pontos1
              ? "Jogador 2 venceu o jogo!"
              : "Empate geral!"}
          </h2>

          <button onClick={reiniciar}>Jogar Novamente</button>
        </>
      )}
    </div>
  );
}