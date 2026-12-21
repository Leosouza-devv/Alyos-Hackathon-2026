// Somente dados sintéticos de demonstração são aceitos neste protocolo.
// O domínio reservado não representa uma conta real; o código DEMO é um
// número de teste editável, não uma senha nem um código de autenticação.
const acoes = new Set(["entrar", "cadastro", "recuperar"]);
const emailValido = valor => typeof valor === "string" &&
  /^[A-Za-z0-9._-]{1,48}@example[.]invalid$(?![\s\S])/.test(valor);
const codigoValido = valor => typeof valor === "string" && /^DEMO-[0-9]{4}$(?![\s\S])/.test(valor);

export function registroAutenticacao(acao, emailTeste, codigoTeste) {
  if (!acoes.has(acao) || !emailValido(emailTeste) ||
      !(acao === "recuperar" ? codigoTeste === null : codigoValido(codigoTeste)))
    throw Error("Use somente um e-mail fictício @example.invalid e um código de teste DEMO-0000.");
  return { tipo: "autenticacao-demo", acao, emailTeste, codigoTeste };
}

export function validarRegistroAutenticacao(registro) {
  if (!registro || typeof registro !== "object" || Array.isArray(registro)) return null;
  try {
    const esperado = registroAutenticacao(registro.acao, registro.emailTeste, registro.codigoTeste);
    if (Object.keys(registro).length !== Object.keys(esperado).length ||
        !Object.keys(esperado).every(chave => Object.hasOwn(registro, chave) && registro[chave] === esperado[chave])) return null;
    return esperado;
  } catch { return null; }
}
