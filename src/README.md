# Fontes JavaScript — edição educativa

Este diretório contém exclusivamente os módulos ES para os seis cenários fictícios, a navegação e a cena 3D pública do Alyos. Não inclui APIs, serviços, módulos privados, mecanismos de coleta, dados reais nem código de compartilhamento entre dispositivos.

A hospedagem usa os bundles compilados em `scripts/output/public/` na raiz, não este diretório. A edição educativa funciona sem Node.js ou banco de dados em produção.

## Compilar localmente

Na raiz do repositório, com Node.js e npm disponíveis:

```bash
cd src
npm install
npm run build
npm test
```

O esbuild e o Three.js têm versões fixadas no `package.json`. A compilação produz `dist/hostgator.js` e `dist/cidade.js`, sem modificar os bundles entregues. O teste compara o comportamento do bundle das simulações publicado com o recompilado por meio de um DOM simulado; não é um teste em navegador real nem uma auditoria completa. A cópia ou publicação de novas versões deve ocorrer apenas fora do período de preservação da entrega após a submissão.

## Organização

- `scripts/input/public/hostgator.js`: entrada da aplicação educativa.
- `features/conversas/client/`: histórias fictícias e estado das decisões.
- `features/navegacao/client/`: navegação e estados visuais.
- `features/cupom-natal/client/`, `features/webcam/client/`, `features/autenticacao/client/`: exclusivamente exemplos e mensagens locais; as permissões são simuladas e o formulário exige dados sintéticos.
- `features/cidade-3d/client/`: apresentação visual Three.js.
- `shared/client/dom.js`: referências locais do DOM.
- `tests/fluxos.cjs`: conferência de equivalência comportamental dos seis cenários.

Os arquivos originais legíveis são separados dos arquivos gerados (bundles), facilitando a revisão técnica e a análise de linguagem do GitHub. O código da biblioteca Three.js não é apresentado como autoria do projeto.
