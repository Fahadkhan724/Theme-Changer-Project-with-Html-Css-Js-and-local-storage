let buttons = document.querySelectorAll(".color");
const savedColor = localStorage.getItem("bgcolor");
const textColor = localStorage.getItem("textcolor");
if (savedColor && textColor) {
  document.body.style.backgroundColor = savedColor;
  document.body.style.color = textColor;
}

buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const bgColor = btn.getAttribute("data-bg");
    const txtcolor = btn.getAttribute("data-text");

    document.body.style.backgroundColor = bgColor;
    document.body.style.color = txtcolor;
    localStorage.setItem("bgcolor", bgColor);
    localStorage.setItem("textcolor", txtcolor);
  });
});
