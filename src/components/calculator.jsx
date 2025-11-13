import React, { useState } from "react";
import "./calculator.css";
import sasukeimg from "../assets/sasuke.png";
import BackspaceIcon from '@mui/icons-material/Backspace';

export default function Calculator() {
  const [num, setNum] = useState(0);
  const [oldNum, setOldNum] = useState(0);
  const [operador, setOperador] = useState();
  const [mensagem, setMensagem] = useState("");
  const [operacoesClicadas, setOperacoesClicadas] = useState({
    "+": false,
    "-": false,
    "×": false,
    "÷": false,
  });

  function inputNum(e) {
    const input = e.target.value;
    if (num === 0) {
      setNum(input);
    } else {
      setNum(num + input);
    }
  }

  function clear() {
    setNum(0);
    setOldNum(0);
    setOperador(null);
    setMensagem("");
    setOperacoesClicadas({
      "+": false,
      "-": false,
      "×": false,
      "÷": false,
    });
  }

  function apagarUltimo() {
  // Converte o número em string pra manipular
  const numStr = String(num);

  if (numStr.length > 1) {
    setNum(numStr.slice(0, -1)); // remove o último caractere
  } else {
    setNum(0); // se só tiver 1 dígito, volta pra 0
  }
}

  function operadorHandler(e) {
    const operadorInput = e.target.value;
    setOperador(operadorInput);
    setOldNum(num);
    setNum(0);
    setOperacoesClicadas((prev) => ({
      ...prev,
      [operadorInput]: true,
    }));
  }

  function calcular() {
    let resultado;
    let mensagemTexto = "";

    switch (operador) {
      case "÷":
        resultado = parseFloat(oldNum) / parseFloat(num);
        break;
      case "×":
        resultado = parseFloat(oldNum) * parseFloat(num);
        break;
      case "-":
        resultado = parseFloat(oldNum) - parseFloat(num);
        break;
      case "+":
        resultado = parseFloat(oldNum) + parseFloat(num);
        break;
      default:
        resultado = num;
    }

    setNum(resultado);
    setMensagem(mensagemTexto);
  }

  const todasClicadas = Object.values(operacoesClicadas).every((v) => v === true);

  return (
    <div className="calculadora">
      <div className="display">{num}</div>
      <p className="mensagem">{mensagem}</p>

{todasClicadas && (
  <div className="easter-egg easter-egg-overlay">
    <img src={sasukeimg} alt="Sasuke" className="easter-egg" />
  </div>
)}


      <div className="botoes">
        <button className="btn operador c" onClick={clear}>C</button>
        <button className="btn operador apagar" onClick={apagarUltimo}><BackspaceIcon /></button>
        <button className="btn operador" onClick={operadorHandler} value="÷">÷</button>


        <button className="btn numero" onClick={inputNum} value="7">7</button>
        <button className="btn numero" onClick={inputNum} value="8">8</button>
        <button className="btn numero" onClick={inputNum} value="9">9</button>
        <button className="btn operador" onClick={operadorHandler} value="×">×</button>

        <button className="btn numero" onClick={inputNum} value="4">4</button>
        <button className="btn numero" onClick={inputNum} value="5">5</button>
        <button className="btn numero" onClick={inputNum} value="6">6</button>
        <button className="btn operador" onClick={operadorHandler} value="-">-</button>

        <button className="btn numero" onClick={inputNum} value="1">1</button>
        <button className="btn numero" onClick={inputNum} value="2">2</button>
        <button className="btn numero" onClick={inputNum} value="3">3</button>
        <button className="btn operador" onClick={operadorHandler} value="+">+</button>        


        <button className="btn numero" onClick={inputNum} value=".">,</button>
        <button className="btn numero zero" onClick={inputNum} value="0">0</button>
        <button className="btn igual" onClick={calcular}>=</button>
        
      </div>
    </div>
    
  );
}
