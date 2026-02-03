// import { useState } from "react"
// import './Lottery.css'
// import { genTicket, sum } from "./helper"
// function lottery(){
//     let [ticket, setTicket] = useState(genTicket(3));
//     let isWinning = sum(ticket) === 15;
//     let buyTicket = () =>{
//         setTicket(genTicket(3));
//     }
//     return(
//         <div>
//             <h1>Lottery Game!</h1>
//             <div className="ticket">
//             <span>{ticket[0]}</span>
//             <span>{ticket[1]}</span>
//             <span>{ticket[2]}</span>   
//             </div>
//             <br></br>
//             <button onClick={buyTicket}>Buy New Ticket</button>
//             <h3>{isWinning && "congratulation You Won!"}</h3>
//         </div>
//     )
// }
// export default lottery


import { useState } from "react";
import Ticket from "./Ticket";

// helper functions
function genTicket(n) {
  let arr = [];
  for (let i = 0; i < n; i++) {
    arr.push(Math.floor(Math.random() * 10));
  }
  return arr;
}

function sum(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

export default function Lottery({ n = 3, winningSum = 15 }) {
  let [ticket, setTicket] = useState(genTicket(n));

  let isWinning = sum(ticket) === winningSum;

  let buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>

      <Ticket ticket={ticket} />

      <button onClick={buyTicket}>Buy New Ticket</button>

      <h3>{isWinning && "Congratulations, you won!"}</h3>
    </div>
  );
}
