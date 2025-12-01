const pos1 = document.getElementById("pos1");
const pos2 = document.getElementById("pos2");
const pos3 = document.getElementById("pos3");
const pos4 = document.getElementById("pos4");
const pos5 = document.getElementById("pos5");
const pos6 = document.getElementById("pos6");
const pos7 = document.getElementById("pos7");
const pos8 = document.getElementById("pos8");
const pos9 = document.getElementById("pos9");

const revisadiagional = () => {
  //Diagonal 1
  if (
    pos1.innerText === pos5.innerText &&
    pos5.innerText === pos9.innerText &&
    pos1.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Diagonal 2
  if (
    pos3.innerText === pos5.innerText &&
    pos5.innerText === pos7.innerText &&
    pos3.innerText !== "\u00A0"
  ) {
    return true;
  }
  return false;
};

const revisalineas = () => {
  //Horizontal 1
  if (
    pos1.innerText === pos2.innerText &&
    pos2.innerText === pos3.innerText &&
    pos1.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Horizontal 2
  if (
    pos4.innerText === pos5.innerText &&
    pos5.innerText === pos6.innerText &&
    pos4.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Horizontal 3
  if (
    pos7.innerText === pos8.innerText &&
    pos8.innerText === pos9.innerText &&
    pos7.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Vertical 1
  if (
    pos1.innerText === pos4.innerText &&
    pos4.innerText === pos7.innerText &&
    pos1.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Vertical 2
  if (
    pos2.innerText === pos5.innerText &&
    pos5.innerText === pos8.innerText &&
    pos2.innerText !== "\u00A0"
  ) {
    return true;
  }
  //Vertical 3
  if (
    pos3.innerText === pos6.innerText &&
    pos6.innerText === pos9.innerText &&
    pos3.innerText !== "\u00A0"
  ) {
    return true;
  }
  return false;
};

const cruzocirculo = (valor) => {
  if (valor.innerText === "\u00A0") {
    valor.innerText = "X";
  } else if (valor.innerText === "X") {
    valor.innerText = "O";
  } else if (valor.innerText === "O") {
    valor.innerText = "\u00A0";
  }

  if (revisalineas() || revisadiagional()) {
    alert("¡Hay un ganador!");
  }
};

/* pos1.addEventListener("click", () => cruzocirculo(pos1));
pos2.addEventListener("click", () => cruzocirculo(pos2));
pos3.addEventListener("click", () => cruzocirculo(pos3));
pos4.addEventListener("click", () => cruzocirculo(pos4));
pos5.addEventListener("click", () => cruzocirculo(pos5));
pos6.addEventListener("click", () => cruzocirculo(pos6));
pos7.addEventListener("click", () => cruzocirculo(pos7));
pos8.addEventListener("click", () => cruzocirculo(pos8));
pos9.addEventListener("click", () => cruzocirculo(pos9)); */

const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
  pos1.innerText = "\u00A0";
  pos2.innerText = "\u00A0";
  pos3.innerText = "\u00A0";
  pos4.innerText = "\u00A0";
  pos5.innerText = "\u00A0";
  pos6.innerText = "\u00A0";
  pos7.innerText = "\u00A0";
  pos8.innerText = "\u00A0";
  pos9.innerText = "\u00A0";
});

document.onmouseover = function (e) {
  const el = e.target;
  //el.style.backgroundColor = "lightblue";
  //alert(el);
  if (el.innerText === "\u00A0") {
    //el.style.backgroundColor = "lightgreen";
    //alert(el.innerText);
    el.addEventListener("click", () => {
      cruzocirculo(el);
    });
  }
};
