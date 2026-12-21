import { registroAutenticacao } from "./autenticacao-registro.js";
export function iniciarAutenticacaoPublica() {
  const dialogo = document.getElementById("autenticacao-link");
  const email = document.getElementById("publico-auth-email");
  const codigo = document.getElementById("publico-auth-codigo");
  const status = document.getElementById("publico-auth-status");
  const limpar = () => { email.value = ""; codigo.value = ""; status.hidden = true; };
  document.getElementById("abrir-autenticacao").addEventListener("click", () => { limpar(); dialogo.showModal(); });
  dialogo.addEventListener("close", limpar);
  window.addEventListener("pagehide", limpar);
  document.getElementById("publico-auth-confirmar").addEventListener("click", () => {
    try {
      registroAutenticacao("entrar", email.value, codigo.value);
      email.value = codigo.value = "";
      status.textContent = "Demonstração concluída. Uma tela de acesso não comprova a identidade do site. Confira o domínio e acesse o serviço pelo canal oficial. Nenhuma credencial foi enviada.";
    } catch {
      email.value = codigo.value = "";
      status.textContent = "Use somente um endereço terminado em @example.invalid e um código DEMO de quatro dígitos.";
    }
    status.hidden = false;
  });
}
