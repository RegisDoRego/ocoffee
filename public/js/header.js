initBurgerMenu();

function initBurgerMenu() {
  const menuNavbar = document.getElementById("menu-navbar");
  const menuButton = document.getElementById("menu-button");
  
  menuButton.addEventListener("click", () => {
    menuNavbar.classList.toggle("expanded");
  });
};

function showItAll() {
  const hiddenDiv = document.getElementsByClassName("only-display-3-articles");
  
  if (hiddenDiv.style.display == "none") {
    hiddenDiv.style.display = "grid";
  } else if (hiddenDiv.style.display == "grid") {
    hiddenDiv.style.display = "none";
  }
}
