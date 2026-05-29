let cont = document.getElementsByClassName("cont")[0];
const decrement = document.getElementById("decrement");
const increment = document.getElementById("increment");
const reset = document.getElementById("reset");
console.log(cont);

increment.addEventListener("click", () => {
  let contador = Number(cont.innerHTML);
  contador++;
  cont.innerHTML = contador;
});
decrement.addEventListener("click", () => {
  let contador = Number(cont.innerHTML);
  if (contador === 0) {
    cont.innerHTML = "0";
  } else {
    contador--;
    cont.innerHTML = contador;
  }
});

reset.addEventListener("click", () => {
  let contador = Number(cont.innerHTML);
  cont.innerHTML = "0";
});
