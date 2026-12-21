export function iniciarCupomPublico() {
  const dialogo = document.getElementById("qr");
  const exemplo = document.getElementById("publico-qr-exemplo");
  document.getElementById("abrir-qr").addEventListener("click", () => {
    exemplo.hidden = true;
    dialogo.showModal();
  });
  document.getElementById("publico-qr-ver").addEventListener("click", () => { exemplo.hidden = false; });
}
