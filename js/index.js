
 window.addEventListener("DOMContentLoaded", () => {
  let calculBtn = document.querySelectorAll('.calcBtn');
  let clearBtn = document.querySelector('#clear');
  let backspaceBtn = document.querySelector('#backspace');
  let equalToBtn = document.querySelector('#equalTo');
  let displayCal = document.querySelector('#display');
  let bracketBtn = document.querySelector('#bracketBtn');

  let justEvaluated = false; // "=" bosilgandan keyin flag

  // Son va operator tugmalari
  calculBtn.forEach((el) => {
    el.addEventListener("click", () => {
      if (justEvaluated) {
        if (!isNaN(el.value) || el.value === ".") {
          // Agar raqam yoki nuqta bo‘lsa → yangi hisob boshlanadi
          displayCal.value = "";
          displayCal.value += el.value;
        } else {
          // Agar operator bo‘lsa → natijaga ulanadi
          displayCal.value += el.value;
        }
        justEvaluated = false;
      } else {
        displayCal.value += el.value;
      }
    });
  });

  // Bracket tugmasi
  let isOpen = true;
  bracketBtn.addEventListener('click', () => {
    if (isOpen) {
      displayCal.value += "(";
    } else {
      displayCal.value += ")";
    }
    isOpen = !isOpen;
    justEvaluated = false;
  });

  // Hisoblash funksiyasi
  const evaluate = () => {
    if (displayCal.value !== "") {
      try {
        let result = eval(displayCal.value);
        displayCal.value = result;
        justEvaluated = true; // "=" bosilgandan keyin flag yoqiladi
      } catch (err) {
        displayCal.value = "Error";
        justEvaluated = true;
      }
    }
  };

  // "=" bosilganda
  equalToBtn.addEventListener('click', evaluate);

  // Tozalash
  clearBtn.addEventListener('click', () => {
    displayCal.value = "";
    justEvaluated = false;
  });

  // Backspace
  backspaceBtn.addEventListener('click', () => {
    if (justEvaluated) {
      displayCal.value = "";
      justEvaluated = false;
    } else {
      displayCal.value = displayCal.value.slice(0, -1);
    }
  });
});

