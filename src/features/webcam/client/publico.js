export function iniciarCameraPublica() {
  const dialogo = document.getElementById("webcam");
  const resultado = document.getElementById("publico-camera-resultado");
  const texto = document.getElementById("publico-camera-texto");
  document.getElementById("testar-webcam").addEventListener("click", () => {
    resultado.hidden = true;
    dialogo.showModal();
  });
  document.getElementById("publico-camera-permitir").addEventListener("click", () => {
    texto.textContent = "Ao conceder permissões reais, um site pode acessar câmera e microfone enquanto a autorização estiver ativa. Verifique a necessidade e a origem do pedido; revogue permissões desconhecidas.";
    resultado.hidden = false;
  });
  document.getElementById("publico-camera-recusar").addEventListener("click", () => {
    texto.textContent = "Recusar uma permissão inesperada é uma decisão prudente. Uma página confiável deve explicar por que precisa do recurso.";
    resultado.hidden = false;
  });
}
