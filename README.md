# Alyos — Segurança digital na prática

**Hackathon de Natal — Papo de Dev RJ · 2026**  
**Tema:** Segurança Pública  
**Participante:** Leonardo S. Souza  
**Área de atuação:** Full Stack  
**Formato da entrega:** Aplicação web educativa e interativa  
**Pitch:** [Assistir ao vídeo de 1min30 (Google Drive)](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing) · [Legendas em português](docs/media/alyos-pitch.pt-BR.srt)  
**Perfil para divulgação em caso de premiação:** [LinkedIn](https://www.linkedin.com/in/leonardo-s-souza-a054703aa/)

**[Acessar a plataforma](https://alyos.com.br/)** · [Documentação complementar](docs/perguntas-projeto.md) · [Assistir ao pitch](#pitch-em-vídeo)

> Conhecer o risco é o primeiro passo para não se tornar uma vítima.

## Sobre o projeto

O Alyos é uma plataforma de educação preventiva que ajuda pessoas a reconhecer golpes de engenharia social, tomar decisões mais seguras e compreender como permissões e o fornecimento desatento de informações podem comprometer a privacidade. A solução oferece seis experiências interativas exclusivamente fictícias, com orientações e feedback no próprio navegador. É dirigida a pessoas com diferentes níveis de familiaridade digital e pode ser adotada em atividades educativas.

**Edição pública e protótipo original.** O site é uma prévia educativa deliberadamente limitada dos riscos e das capacidades estudados no laboratório experimental privado. O protótipo original não é disponibilizado ao público; as experiências publicadas ilustram os riscos sem reproduzir mecanismos operacionais de coleta. A edição educativa é a solução final apresentada ao Hackathon.

### Contexto e relação com Segurança Pública

A transformação de serviços bancários, comunicações pessoais, compras e serviços públicos em experiências digitais amplia a necessidade de saber avaliar mensagens, sites e solicitações de acesso a dados. Uma interface familiar ou um pedido feito em nome de alguém conhecido não são, por si sós, garantias de legitimidade.

Golpes de engenharia social exploram a confiança, a urgência, a curiosidade e outras reações humanas para influenciar uma decisão. Podem envolver pedidos de transferências, códigos de verificação, imagens de comprovantes, links promocionais ou páginas que solicitam informações e permissões. O problema não se limita ao domínio técnico: envolve reconhecer o contexto, interromper decisões precipitadas e verificar informações por uma fonte independente.

O Alyos parte desse problema para criar uma **experiência de aprendizagem por simulação**, na qual o visitante pratica a identificação de sinais de risco antes de enfrentar uma situação semelhante no mundo real.

A proposta contribui para a dimensão preventiva da segurança pública: fortalecer a autonomia digital, orientar a reação a fraudes e tornar práticas de proteção mais compreensíveis para públicos com diferentes níveis de familiaridade tecnológica.

O projeto não pretende substituir bancos, autoridades policiais, serviços de suporte, mecanismos de proteção do dispositivo ou profissionais de segurança. Trata-se de uma ferramenta complementar de conscientização e educação.

### Diferencial e objetivos

O diferencial está na combinação de três elementos:

- **Experiência ativa:** em vez de apenas ler uma lista de orientações, o visitante toma decisões e observa consequências fictícias.
- **Análise contextual:** as conversas explicam por que determinados indícios merecem atenção e por que consultar outra fonte é diferente de simplesmente pedir mais explicações ao contato suspeito.
- **Responsabilidade técnica:** os riscos inicialmente estudados em provas de conceito privadas foram convertidos em demonstrações educativas que não precisam acessar dados pessoais ou sensores reais para funcionar.

- Exercitar a identificação de mensagens suspeitas e tentativas de engenharia social.
- Demonstrar a importância de verificar identidade, destino de pagamentos e origem de solicitações.
- Explicar os riscos associados à exposição de localização, informações técnicas, imagem e dados inseridos em páginas.
- Apresentar orientações práticas de prevenção e encaminhamento para canais oficiais em caso de fraude.
- Preservar a finalidade educativa sem disponibilizar ferramentas operacionais de coleta de dados ao público.

A investigação experimental privada fundamentou a compreensão dos riscos, mas não é parte funcional da edição candidata à submissão. A aplicação não utiliza os dados reais observados nessa investigação, não faz captura de sensores, não coleta credenciais reais e não transmite respostas a um servidor de aplicação. Os efeitos educacionais ainda não foram medidos.

## Acesso à entrega

- **Aplicação publicada na HostGator:** [alyos.com.br](https://alyos.com.br/).
- **Código-fonte JavaScript legível da edição educativa:** [src/](src/) · [Instruções de compilação e teste](src/README.md).
- **Artefato estático de publicação:** [index.html](index.html), [scripts compilados](scripts/output/public/) e [estilos compilados](style/public/).
- **Documentação complementar:** [docs/perguntas-projeto.md](docs/perguntas-projeto.md).
- **Pitch:** [vídeo no Google Drive](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing) e [legendas](docs/media/alyos-pitch.pt-BR.srt).

A aplicação é acessível diretamente no navegador, sem cadastro ou instalação. Este repositório público independente disponibiliza exclusivamente a edição educativa, seus fontes de desenvolvimento, testes e materiais de apresentação revisados. O repositório original e o histórico experimental permanecem privados, sem vínculo de ancestralidade com esta entrega.

## Versão entregue

**Identificação inequívoca da versão:** `ALYOS-HC2026-20261221-R2` — edição educativa do Hackathon de Natal 2026, revisão validada em 21/12/2026.  
**Versão definitiva:** [`alyos-hc2026-r2`](https://github.com/Leosouza-devv/Alyos-Hackathon-2026/tree/alyos-hc2026-r2) · [commit de referência do HTML corrigido](https://github.com/Leosouza-devv/Alyos-Hackathon-2026/commit/ad1b69b6f4cdc4d133929a038014d254f3c0d5da) · [manifesto dos sete arquivos](docs/versao-entregue.md).  
**Endereço da aplicação:** <https://alyos.com.br/>.

A distribuição corresponde às seis experiências da edição educativa, com fontes JavaScript legíveis, recompilação verificada, correção da referência CSS obsoleta, controle de cache do bundle das interações e redirecionamento HTTP para HTTPS. Na revisão R2, o rodapé passou a abrir este README público diretamente em nova aba e a explicar a natureza limitada da demonstração em relação ao protótipo privado. O catálogo e a lógica das experiências permanecem inalterados. A identificação acima e o manifesto vinculam a entrega ao conjunto técnico de publicação; a tag identifica o commit definitivo da entrega, cujo permalink completo também constará no e-mail de submissão. A versão entregue ficará acessível à organização de 21 a 25/12/2026, inclusive, e será preservada sem alterações após o primeiro envio.

## Funcionalidades e resultados

### Escopo da edição final

| Dimensão | Entrega disponível |
| --- | --- |
| Conversas fictícias | Pix divergente, Código por SMS e Comprovante falso, com caminhos de investigação, resultado, Raio-X e ajuda. |
| Exposição de dados | Cupom de Natal, Captura de imagem e Autenticação, em versões exclusivamente ilustrativas e locais. |
| Ajuda | Orientações de reação e referências a fontes institucionais. |
| Interface | Página web responsiva, diálogos interativos e cena visual 3D complementar. |
| Distribuição | Artefato estático de publicação, sem necessidade de servidor de aplicação para as experiências. |

São **seis experiências interativas**, sendo três conversas com o fluxo completo de quatro etapas e três simulações de exposição de dados. A contagem distingue os tipos de experiência: nem todas implementam o mesmo fluxo de decisão e análise.

Ficam fora do escopo desta edição: autenticação real de contas, integração bancária, câmera ou microfone reais, rastreamento de localização, armazenamento de respostas em banco de dados, monitoramento de usuários, reconhecimento facial e detecção automática de fraudes.

**Delimitação da entrega ao Hackathon.** A solução final é exclusivamente a plataforma educativa descrita acima. O laboratório experimental permanece em ambiente privado e não integra o artefato publicado. Os testes anteriores constituem uma etapa de investigação técnica que fundamentou a escolha dos cenários, e não uma funcionalidade da edição final, uma base de dados utilizada pelas simulações ou uma avaliação de sua eficácia social. Os relatos históricos documentam a origem da proposta e os riscos investigados; as fotografias e demais registros experimentais não integram esta distribuição pública.

### Jornada do visitante

1. Acessar [alyos.com.br](https://alyos.com.br/) e descobrir a proposta do Alyos.
2. Ler a introdução sobre engenharia social, urgência e verificação de identidade.
3. Selecionar uma situação na área de simulações.
4. Avaliar a situação, tomar decisões e observar os resultados fictícios.
5. Identificar os indícios de risco e consultar as orientações de ajuda.
6. Repetir a experiência com outra decisão, comparar os resultados ou escolher outro cenário.

### Fluxo das conversas

As três conversas principais reutilizam o mesmo mecanismo de simulação, com conteúdo e consequências específicos para cada história.

| Etapa | Funcionamento | Competência exercitada |
| --- | --- | --- |
| **Decisão** | O visitante pode agir imediatamente, investigar ou verificar a informação em um canal independente fictício. | Resistir à pressão e distinguir uma explicação de uma verificação. |
| **Resultado** | A aplicação apresenta a consequência simulada da decisão e analisa se a informação foi conferida. | Relacionar a ação ao risco ou à proteção. |
| **Raio-X** | Três pistas da história são explicadas, acompanhadas de uma regra prática de prevenção. | Reconhecer sinais de engenharia social. |
| **Ajuda** | São apresentadas orientações para um caso semelhante, o caminho de decisões e opções para repetir ou voltar. | Transferir o aprendizado para o cotidiano. |

```mermaid
flowchart TD
    A["Escolher uma conversa"] --> B["Decisão inicial"]
    B --> C["Agir sem conferir"]
    B --> D["Investigar o pedido"]
    B --> E["Verificar por outro canal"]
    D --> C
    D --> E
    E --> F["Decisão de proteção"]
    E --> C
    C --> G["Resultado de risco simulado"]
    F --> H["Resultado de proteção simulado"]
    G --> I["Raio-X: três pistas"]
    H --> I
    I --> J["Ajuda e orientações"]
    J --> K["Repetir ou escolher outro cenário"]
```

As escolhas são tratadas na página. Não há execução de pagamentos, chamadas telefônicas, alteração de senhas ou consulta a contas reais. O estado das conversas é reiniciado ao repetir a história, e o conteúdo da experiência é limpo ao fechar o diálogo.

### Orientações de ajuda

A seção **Ajuda prática** atende também quem chega ao site após uma situação suspeita. O conteúdo aborda links desconhecidos, divulgação de senhas e códigos, transferências fraudulentas, instalação de aplicativos indicados por terceiros e formas de auxiliar outra pessoa sem constrangê-la.

Para incidentes reais, o Alyos encaminha o visitante a orientações de prevenção e canais oficiais. Não realiza atendimento, registro de ocorrência ou recuperação financeira por conta própria.

### Pix divergente — falsa identidade e urgência

**Contexto:** na história fictícia “Um favor para a Bia”, um número desconhecido apresenta-se como uma irmã e solicita R$ 180,00 para pagar um remédio. O destinatário indicado na tela de Pix não corresponde ao estabelecimento mencionado.

**Interação:** o usuário pode confirmar o pagamento fictício, questionar a divergência ou simular uma ligação ao contato antigo. A verificação independente revela que a pessoa legítima não fez o pedido.

**Resultado:** a decisão de prosseguir apresenta uma perda fictícia de R$ 180,00. A decisão de cancelar mostra que o valor foi preservado.

**Pistas examinadas:** foto de perfil que não comprova identidade, prazo urgente e recebedor diferente do esperado.

**Aprendizado:** confirmar identidade pelo canal já conhecido e conferir o destinatário antes de qualquer transferência. Em uma fraude real, o usuário deve procurar seu banco pelos canais oficiais; a eventual devolução pelo MED depende da avaliação do caso. [Orientação do Banco Central](https://www.bcb.gov.br/meubc/faqs/p/vitima-fez-um-pix-e-caiu-em-um-golpe).

### Código por SMS — falsa central de segurança

**Contexto:** na história “Um acesso inesperado”, o visitante recebe um código após uma tentativa de acesso que não iniciou. Um suposto atendente solicita o código sob a justificativa de cancelar a operação.

**Interação:** o usuário pode repassar o código simulado, questionar a identidade do contato ou consultar a área de segurança fictícia do aplicativo oficial.

**Resultado:** a decisão de compartilhar o código mostra a conclusão de um acesso indevido na história. A decisão de recusar e proteger a conta apresenta a interrupção da tentativa.

**Pistas examinadas:** código não solicitado, diferença entre a finalidade indicada na mensagem e a justificativa do contato, confiança excessiva em uma identificação ou protocolo.

**Aprendizado:** códigos de acesso devem ser usados apenas na operação legítima que o próprio usuário iniciou e compreendeu. A simples chegada de um código não comprova, isoladamente, que uma conta foi invadida.

### Comprovante falso — confirmação de recebimento

**Contexto:** na história “O motorista chegou”, um vendedor anuncia um celular por R$ 1.800,00. Um comprador envia uma imagem de comprovante e pressiona pela entrega imediata do aparelho.

**Interação:** o usuário pode liberar a retirada, examinar a imagem ou consultar um extrato bancário fictício. O extrato não apresenta o recebimento do valor.

**Resultado:** a entrega precipitada leva à perda fictícia do aparelho. A comparação com o extrato antes da entrega preserva o produto.

**Pistas examinadas:** informações visualmente convincentes que não comprovam o crédito, pressão pela retirada e ausência de entrada no próprio extrato.

**Aprendizado:** uma imagem de comprovante não substitui a confirmação do crédito no aplicativo do banco da própria pessoa.

### Cupom de Natal — rede, aparelho e localização

**Contexto:** uma oferta promocional fictícia apresenta a possibilidade de solicitar informações do aparelho e da rede.

**Interação:** ao selecionar “Ver exemplo de informações”, o sistema exibe um dispositivo demonstrativo, uma localização fictícia e o endereço de documentação `192.0.2.10`, pertencente ao bloco reservado para exemplos técnicos.

**Aprendizado:** dados técnicos e geográficos podem revelar mais do que o necessário para uma finalidade. A demonstração não consulta o endereço IP do visitante, sua posição ou as características do seu aparelho para preencher o painel.

### Captura de imagem — autorização consciente

**Contexto:** uma página desconhecida parece solicitar acesso à câmera e ao microfone.

**Interação:** o visitante simula a concessão ou a recusa da permissão. Cada alternativa retorna uma explicação sobre a necessidade, a origem e a finalidade do acesso.

**Aprendizado:** permissões reais devem ser avaliadas antes de concedidas. Neste exercício, não se abre a câmera, não se grava áudio e não se pede autorização de sensores ao navegador.

### Autenticação — exposição por formulário

**Contexto:** uma tela de acesso pode levar o usuário a inserir informações sem verificar se o serviço é legítimo.

**Interação:** a edição educativa permite testar um identificador fictício como `teste@example.invalid` e um código sintético como `DEMO-1234`. A interface valida o formato e exibe uma mensagem educativa de conclusão ou de correção. Os campos são limpos também quando o diálogo é aberto ou fechado.

O domínio `.invalid` é reservado para endereços deliberadamente inválidos. O código DEMO é um valor de teste, não uma senha nem uma credencial de segurança.

**Aprendizado:** aparência de uma página não comprova sua autenticidade. A simulação não realiza cadastro, login, recuperação de conta, transmissão dos campos ou autenticação perante um serviço externo. Não utilize credenciais, CPF ou códigos reais.

### Validação técnica e resultados registrados

| Verificação | Resultado | Alcance |
| --- | --- | --- |
| Compilação da edição estática | Concluída no desenvolvimento. | Geração dos arquivos distribuíveis. |
| Suíte geral de desenvolvimento | **30 de 30 testes aprovados** na execução registrada. | Cobertura dos testes existentes; não é prova de conformidade universal ou de ausência de falhas. |
| Suíte exclusiva da edição HostGator | **2 de 2 testes aprovados**, reexecutados em 20/12/2026. | Verificação estática da separação dos arquivos e busca por lógica de coleta/transmissão no bundle das experiências. |
| Fluxos educativos | **Seis de seis fluxos aprovados em DOM simulado** na revisão de 20/12/2026, após a delimitação do catálogo final; verificações sintáticas dos dois bundles também aprovadas. | Exercício das interações em ambiente simulado; não equivale a teste visual ou funcional completo em navegadores ou aparelhos físicos. |
| Integridade do conjunto publicado | Em 21/12/2026, a estrutura esperada de sete arquivos foi conferida no cPanel, incluindo o índice atualizado e o arquivo de configuração do Apache. | Conferência de estrutura, versões e funcionamento; não constitui verificação criptográfica de todos os arquivos servidos. |
| Evidências experimentais | Registros históricos preservados privadamente; esta distribuição contém relatos qualitativos e ilustrações fictícias no pitch. | Fundamentação dos riscos, não prova de invasões ou resultado mensurado de aprendizagem. |
| Pitch | MP4 Full HD com áudio e duração de 90 s, além de legenda SRT. | Material de apresentação; não é medição de eficácia educativa. |

**Revisão de 21/12/2026:** os fontes JavaScript educativos foram recompilados com esbuild 0.24.2 e Three.js 0.170.0. Seis de seis experiências e 38 estados/mensagens apresentaram equivalência comportamental em um DOM simulado; o bundle visual `cidade.js` permaneceu idêntico byte a byte. Os dois bundles foram verificados sintaticamente.

**Vistoria em produção — 21/12/2026.** A aplicação abriu em HTTPS e as seis experiências foram conferidas no navegador: os três diálogos de conversas, com consequências fictícias, Raio-X e ajuda; o painel de cupom com informações predefinidas; a concessão e a recusa fictícias de câmera; e a autenticação com valores de demonstração e limpeza dos campos. A área de referências também foi aberta. O bundle de interações carregou com a referência de cache `hostgator.js?v=00b0928`, e os três estilos previstos estão presentes. O cenário de link enganoso não consta do catálogo. No navegador cloud, a apresentação WebGL não estava disponível; a alternativa visual estática permitiu usar as experiências.

| Verificação em produção | Resultado observado |
| --- | --- |
| Aplicação e seis experiências | Acesso e fluxos educativos conferidos; não houve solicitação real de câmera ou localização nas experiências testadas. |
| Domínio e HTTPS | Resposta HTTP 200 na aplicação HTTPS e redirecionamento de HTTP para HTTPS conferido. |
| Certificado e TLS | Certificado Let’s Encrypt válido até 18/03/2027; TLS 1.2 e 1.3; nota A no [teste SSL Labs](https://www.ssllabs.com/ssltest/analyze.html?d=alyos.com.br) na data da vistoria. |
| HostGator | Diretório público inspecionado com HTML, duas saídas JavaScript, três CSS, `.htaccess` e o diretório de validação de certificado; backup fora da raiz pública. Não foram observados arquivos experimentais na estrutura inspecionada. |
| Políticas de navegador | O arquivo `.htaccess` contém restrições explícitas a câmera, microfone, geolocalização, conexões e formulários; a configuração foi conferida, não uma auditoria independente de todos os cabeçalhos e tráfego. |
| Pitch | Drive configurado para qualquer pessoa com o link; reprodução iniciada no navegador. O MP4 preparado tem H.264/AAC e duração de 90,000 s. |

**Conferência complementar (R2):** o novo texto do rodapé foi conferido em produção e o clique em “Ver documentação do projeto” abriu com sucesso o README do repositório público. A alteração restringe-se ao HTML do rodapé e aos documentos de entrega; a lógica das seis experiências permanece a mesma.

Esses resultados descrevem a versão técnica conferida em 21/12 e não representam certificação de segurança, validação sistemática em toda combinação de dispositivo e navegador, nem avaliação de eficácia pedagógica.

Os testes específicos analisam a presença dos sete arquivos previstos, as interfaces públicas, as políticas declaradas e a ausência de determinados mecanismos de captura ou comunicação no bundle público. A verificação estática não substitui testes de tráfego, revisão independente ou validação integral do ambiente de hospedagem.

Os registros históricos do laboratório evidenciam a possibilidade técnica dos riscos abordados, enquanto os testes de software verificam aspectos do funcionamento da edição educativa. Nenhum desses conjuntos de evidências mede a eficácia pedagógica do Alyos. Os resultados de uma futura avaliação de aprendizagem deverão ser obtidos separadamente, mediante as atividades fictícias descritas em [Limitações e próximos passos](#limitações-e-próximos-passos), sem reutilizar informações reais dos experimentos privados.

## Tecnologias utilizadas

| Tecnologia | Função |
| --- | --- |
| HTML5 | Estrutura semântica da página, links, formulários demonstrativos e diálogos nativos. |
| SCSS / CSS | Estilos, composição da identidade visual, responsividade e estados da interface. O Sass é utilizado na etapa de desenvolvimento. |
| JavaScript (ES Modules na origem) | Regras das histórias, decisões e estados; navegação; manipulação de interface e validação de exemplos. |
| esbuild | Empacotamento dos módulos JavaScript em arquivos estáticos de distribuição. |
| Three.js | Composição da cena visual interativa 3D, complementar às experiências educativas. |
| Node.js e npm | Ambiente de compilação e testes durante o desenvolvimento, não exigido no servidor de produção. |
| Apache / HostGator | Distribuição do conteúdo estático e configuração das políticas HTTP por `.htaccess`. |
| Git e GitHub | Versionamento, preservação do desenvolvimento e organização dos materiais de apresentação. |

### Arquitetura e implementação

A edição final utiliza uma arquitetura de aplicação web estática, com as experiências executadas no cliente. Não exige API de negócio, banco de dados, servidor Node.js ou processamento de casos no backend em produção.

```mermaid
flowchart TD
    A["Hospedagem estática - HostGator"] --> B["Navegador do visitante"]
    B --> C["HTML: interface, navegação e diálogos"]
    B --> D["CSS: layout, estados e responsividade"]
    B --> E["JavaScript: lógica das experiências"]
    E --> F["Conversas fictícias e máquina de estados"]
    E --> G["Permissões simuladas"]
    E --> H["Exemplos fictícios de dados e formulário"]
    B --> I["Cena visual 3D complementar"]
    F --> J["Feedback educativo local"]
    G --> J
    H --> J
```

O domínio hospeda e entrega os recursos estáticos. Depois de carregados, as experiências atualizam conteúdo e estados diretamente na interface. As referências externas existem como links de navegação escolhidos pelo visitante; não são integrações necessárias para gerar os resultados das simulações.

### Organização por funcionalidades

O código de desenvolvimento foi estruturado por responsabilidade. A organização de origem separa os componentes de navegação, conversas, exemplos de privacidade, captura simulada, autenticação fictícia, estilos e elementos compartilhados.

O simulador das conversas separa dados estáticos das histórias de sua lógica de apresentação. Um cenário define contexto, mensagens, caminhos de decisão, evidência simulada, consequências, três pistas e ajuda. O controlador da experiência alterna os estados e apresenta os dados do cenário correspondente, permitindo ampliar o catálogo educativo sem duplicar todo o fluxo.

A edição final compila exclusivamente as interações públicas necessárias ao navegador. Os [fontes JavaScript legíveis](src/) são disponibilizados para avaliação técnica e compilação local. A pasta `src/` não precisa ser hospedada. O histórico anterior do projeto não é parte do conjunto de arquivos de publicação.

### Usabilidade e acessibilidade

A experiência utiliza textos em português brasileiro, ações identificáveis, estados visuais das decisões, diálogos com títulos e botões de fechamento, navegação por teclado, indicação de seção ativa, mensagem de status no formulário demonstrativo e recurso de retorno ao conteúdo.

A navegação considera a preferência do sistema por movimento reduzido. As conversas possuem indicação da etapa atual e retorno do foco ao cartão de origem ao fechar o diálogo. A cena 3D é um elemento complementar; não representa um requisito pedagógico das histórias.

Essas medidas favorecem a acessibilidade, mas o projeto ainda não passou por uma auditoria completa de conformidade com WCAG ou testes sistemáticos com tecnologias assistivas.

## Como executar e testar

### Compilação opcional dos fontes JavaScript

Os módulos legíveis, as versões fixadas das dependências e as instruções estão em [src/README.md](src/README.md). O comando `npm run build`, executado em `src/`, gera os dois bundles em `src/dist/`, sem modificar a versão entregue. A edição estática já compilada não exige esse procedimento.

### Prévia local da edição estática

Os arquivos atuais da branch `main` já foram compilados. Para uma prévia visual exclusivamente local, copie somente `index.html`, `scripts/` e `style/` para uma pasta dedicada e utilize um servidor estático no computador.

Com Python instalado, a partir da pasta dedicada:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8000` no mesmo computador. Não é preciso iniciar serviços do laboratório ou instalar dependências de desenvolvimento. O servidor de prévia não interpreta `.htaccess`, portanto não reproduz integralmente a configuração de segurança do Apache em produção. A política CSP declarada no HTML continua pertencendo ao documento.

### Publicação estática na HostGator

O deploy deve utilizar somente os sete arquivos de publicação, preservando suas pastas relativas:

1. Confirme o domínio e o diretório raiz associado a ele no cPanel; faça backup da instalação atual.
2. Envie `index.html`, `.htaccess`, `scripts/` e `style/` para o diretório de publicação.
3. Confirme a presença dos arquivos ocultos, em especial `.htaccess`, e a configuração de HTTPS no domínio.
4. Verifique os recursos da página, os seis fluxos educativos e os cabeçalhos HTTP efetivamente servidos.
5. Não envie `.git`, arquivos de histórico, módulos experimentais, conteúdos originais de testes ou `docs/media/` para o diretório do site.

A edição estática não necessita de Node.js ou banco de dados no ambiente de hospedagem. Caso a configuração HTTP do provedor não aceite alguma diretiva, deve-se verificar a compatibilidade antes de remover proteções.

## Percurso para avaliação

Abra [alyos.com.br](https://alyos.com.br/) em um navegador moderno com JavaScript habilitado. Não é necessário instalar aplicativo, criar conta ou conceder permissões de câmera, microfone e localização.

Para avaliar rapidamente o projeto, recomenda-se:

1. Abrir **Pix divergente**, testar uma decisão imediata e depois repetir verificando o contato por outro canal.
2. Consultar o **Raio-X** e a área de ajuda.
3. Experimentar **Cupom de Natal**, **Captura de imagem** e **Autenticação** para entender a distinção entre os riscos estudados e suas representações fictícias.
4. Assistir ao [pitch](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing) e consultar a descrição dos aprendizados da investigação experimental nesta documentação.

### Conferência manual recomendada

| Cenário | Resultado esperado |
| --- | --- |
| Pix divergente | As decisões de confirmar e de cancelar produzem consequências fictícias diferentes; a consulta independente altera o contexto. |
| Código por SMS | O repasse gera consequência fictícia de risco; a alternativa de proteção interrompe essa tentativa na história. |
| Comprovante falso | O extrato simulado mostra ausência do crédito; o visitante pode optar por manter o produto. |
| Cupom de Natal | São revelados somente valores fixos de exemplo; não aparece pedido real de localização. |
| Captura de imagem | Permitir e recusar apresentam mensagens educativas, sem popup real de permissão ou captura de sensores. |
| Autenticação | Identificadores fictícios válidos geram confirmação; entradas fora do formato geram orientação; nenhum envio de dados é efetuado. |
| Navegação e dispositivos | Conferir diálogos, teclado, foco, retorno à página, responsividade e uso com configuração de movimento reduzido. |
| Hospedagem | Inspecionar recursos carregados, HTTPS e cabeçalhos enviados pelo Apache, verificando que não há endpoints experimentais expostos. |

## Configuração e variáveis de ambiente

A edição educativa é uma distribuição estática e não requer variáveis de ambiente, arquivo `.env`, chaves de API, banco de dados, credenciais de autenticação ou instalação de dependências no servidor. É necessário apenas servir os arquivos HTML, CSS e JavaScript, preservando a estrutura de diretórios. O `.htaccess` contém a configuração de segurança HTTP para Apache; sua aplicação depende do ambiente de hospedagem.

### Privacidade e ciclo de vida das informações

| Categoria | Origem | Processamento e retenção pelas experiências |
| --- | --- | --- |
| Histórias e valores monetários | Conteúdo estático do projeto. | Apresentados no navegador; valores e operações fictícios. |
| Escolhas nas conversas | Interação do visitante. | Estado temporário da experiência; reiniciado ao repetir ou fechar. |
| Informação de rede, dispositivo e localização | Valores de exemplo predefinidos. | Renderização local; não é realizada consulta real para compor o resultado. |
| Permissões de mídia | Botões ilustrativos. | Somente exibição de mensagem de consequência; sem solicitação de acesso. |
| Identificador e código fictícios | Campos preenchidos pelo visitante. | Validação local de formato; campos limpos ao confirmar e ao sair, sem envio a servidor. |

Não há conta de usuário, banco de dados de respostas ou painel de monitoramento conectado à versão estática. A aplicação precisa, naturalmente, carregar HTML, CSS e scripts do servidor para abrir. O tráfego necessário à distribuição dos arquivos e eventuais registros técnicos da hospedagem não são equivalentes à coleta de dados pelas simulações. Não foi realizada auditoria independente da infraestrutura ou de todos os registros do provedor.

### Medidas de defesa

| Controle | Implementação observada no pacote |
| --- | --- |
| Isolamento da edição estática | O conjunto publicado não inclui páginas independentes de captura, servidor de aplicação ou endpoints dos experimentos. |
| Validação de entradas de teste | A autenticação simulada verifica identificador em domínio reservado e código DEMO antes de apresentar o resultado. |
| Content Security Policy (CSP) | Declaração na página e configuração HTTP no `.htaccess`, com restrições de conexões, scripts, mídia, formulários e frames. |
| Permissions Policy | Configuração em `.htaccess` que desabilita câmera, microfone e geolocalização em navegadores compatíveis. |
| Proteção contra enquadramento | Configuração de `X-Frame-Options` e diretiva `frame-ancestors` no cabeçalho CSP. |
| Privacidade e recursos | Configurações de `Referrer-Policy`, `X-Content-Type-Options` e desativação da listagem de diretórios. |
| Tratamento das evidências | Registros experimentais preservados em ambiente privado, com relatos qualitativos nesta documentação e reconstruções fictícias no pitch; nenhum registro visual de pessoas ou sessões privadas é incluído nesta entrega. |

Esses controles são camadas complementares de proteção, não uma garantia de segurança absoluta. Os cabeçalhos dependem da configuração efetiva do servidor Apache e da compatibilidade do navegador; sua aplicação precisa ser conferida no domínio hospedado. A CSP declarada no HTML não substitui todos os efeitos dos cabeçalhos HTTP.

## Organização do projeto

```text
.
├── .htaccess
├── index.html
├── scripts/
│   └── output/
│       └── public/
│           ├── cidade.js
│           └── hostgator.js
├── style/
│   └── public/
│       ├── cidade-recursos.css
│       ├── output.css
│       └── publico.css
├── src/               # Fontes JavaScript da edição educativa e testes
├── README.md
└── docs/
    ├── perguntas-projeto.md
    ├── versao-entregue.md
    └── media/
        ├── alyos-pitch.pt-BR.srt
        └── pitch-capa.jpg
```

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Organização da página, navegação, experiências, ajuda e fontes. |
| [scripts/output/public/hostgator.js](scripts/output/public/hostgator.js) | Bundle das interações educativas da edição pública. |
| [scripts/output/public/cidade.js](scripts/output/public/cidade.js) | Bundle da apresentação visual 3D. |
| [style/public/output.css](style/public/output.css) | Estilos principais compilados. |
| [style/public/publico.css](style/public/publico.css) | Estilização adicional dos diálogos públicos. |
| [style/public/cidade-recursos.css](style/public/cidade-recursos.css) | Apresentação da cena visual e seus recursos. |
| [.htaccess](.htaccess) | Configuração de distribuição estática e políticas de navegador no Apache. |
| [docs/perguntas-projeto.md](docs/perguntas-projeto.md) | Quatro respostas obrigatórias e bibliografia vinculada à fundamentação. |
| [docs/versao-entregue.md](docs/versao-entregue.md) | Identificação da revisão e manifesto dos arquivos de publicação. |
| [docs/media/](docs/media/) | Capa e legendas do pitch; o vídeo é disponibilizado pelo Google Drive. Não é necessário ao funcionamento do site. |

O pacote técnico de publicação é formado exclusivamente pelos sete arquivos da interface e infraestrutura (HTML, dois JavaScripts compilados, três estilos e `.htaccess`). Os [fontes JavaScript em `src/`](src/README.md), os arquivos de mídia e a documentação são materiais separados para revisão e desenvolvimento; não devem ser enviados ao diretório público da hospedagem.

## Documentação complementar

Consulte [**Entendimento do projeto — quatro perguntas obrigatórias**](docs/perguntas-projeto.md), organizado nos seguintes pontos:

1. Motivação e relação com Segurança Pública.
2. Impacto social, público-alvo, escalabilidade e proposta de avaliação.
3. Funcionamento, arquitetura, origem dos dados e limitações.
4. Pitch do projeto.

A [bibliografia obrigatória](docs/perguntas-projeto.md#bibliografia) identifica as fontes e a contribuição de cada referência, vinculadas às afirmações correspondentes.

## Limitações e próximos passos

### Limitações e pendências conhecidas

- A validação registrada compreende testes de desenvolvimento e conferência funcional em produção. Não há auditoria independente de segurança, teste sistemático de todos os navegadores ou relatório de conformidade de acessibilidade.
- A revisão de 21/12 removeu a referência CSS inexistente e confirmou o diálogo de autenticação na hospedagem. A validação em diferentes celulares físicos e navegadores pessoais permanece recomendada.
- O domínio foi conferido em HTTPS, com o certificado e o redirecionamento válidos; o teste SSL Labs apresentou nota A. Isso não é garantia de segurança geral. O HSTS não estava anunciado no teste e constitui possível melhoria futura. As políticas HTTP exigem verificação periódica.
- Não há telemetria de conversas ou resultados de aprendizagem. Por isso não é possível declarar taxas de prevenção ou redução de golpes a partir dos testes técnicos.
- O Alyos não é um detector de fraudes em tempo real. As experiências não analisam comunicações reais, não verificam transações e não substituem atendimento especializado.

### Público-alvo e possibilidades de adoção

A edição é destinada a pessoas que utilizam serviços digitais e desejam melhorar suas decisões de segurança, com atenção especial a quem tem menor familiaridade com golpes, estudantes, familiares e participantes de campanhas comunitárias de conscientização.

Possíveis contextos de aplicação incluem oficinas em instituições de ensino, atividades em centros comunitários, campanhas educativas, orientação familiar e outros ambientes de aprendizagem. Essas aplicações são possibilidades de uso futuro, não parcerias institucionais já realizadas.

### Resultados esperados e avaliação futura

O impacto esperado é melhorar a capacidade de reconhecer sinais suspeitos, verificar informações por fontes independentes e decidir conscientemente sobre compartilhamentos e permissões.

Uma avaliação futura pode comparar o desempenho antes e depois de uma atividade com o Alyos, utilizando cenários fictícios equivalentes e registros voluntários, preferencialmente agregados:

| Indicador proposto | Forma de avaliação |
| --- | --- |
| Identificação de sinais de risco | Proporção de participantes que reconhecem os principais indícios em um cenário fictício. |
| Decisão protetiva | Proporção de escolhas de verificação independente ou recusa de uma solicitação suspeita. |
| Compreensão de permissões | Proporção de respostas corretas sobre a diferença entre dados simulados e acesso real a sensores. |
| Clareza percebida | Questionário breve e voluntário sobre entendimento das consequências e orientações. |

O tamanho e as características do grupo, o método e as limitações da avaliação devem ser relatados. Não se deve confundir melhoria em um exercício com redução comprovada de fraudes no mundo real. **Até a entrega atual, não há métricas quantitativas de impacto educacional medidas.**

### Evolução planejada

- Expandir o catálogo de situações fictícias com novos tipos de fraude.
- Desenvolver atividades educativas para diferentes níveis de familiaridade com tecnologia.
- Realizar sessões de teste com público voluntário para avaliar clareza, usabilidade e aprendizagem.
- Melhorar a acessibilidade, a compatibilidade entre aparelhos e a qualidade das verificações automatizadas.
- Preservar a minimização de informações e a separação entre demonstrações didáticas e recursos experimentais como critérios de evolução.

## Materiais complementares — opcional

### Pitch em vídeo

[![Capa do pitch do Alyos — Conhecer o risco é o primeiro passo para não se tornar uma vítima](docs/media/pitch-capa.jpg)](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing)

**[Assistir ao pitch — Google Drive (1 min 30 s)](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing)** · [Legendas em português (SRT)](docs/media/alyos-pitch.pt-BR.srt)

O pitch combina capturas da interface educativa com reconstruções ilustrativas das três provas de conceito do laboratório. As cenas reconstruídas usam dados fictícios. As observações do laboratório são descritas na [seção correspondente](#laboratório-experimental--versão-privada); os registros visuais de testes privados e suas versões tratadas foram preservados privadamente e não fazem parte desta distribuição.

O vídeo tem resolução de 1920 × 1080, narração em português e legendas. O acesso é pelo Google Drive, configurado para visualização por qualquer pessoa com o link. A reprodução foi conferida na vistoria; a duração de 90 segundos foi verificada no MP4 preparado. O pitch e seus materiais devem permanecer disponíveis e inalterados até 25/12/2026 após a submissão.

## Laboratório experimental — versão privada

Antes da elaboração da edição pública, foram desenvolvidas três provas de conceito em contexto privado para explorar, de forma prática, riscos de exposição de informações associadas à localização, à imagem e aos dados fornecidos em interfaces.

**Distinção metodológica entre investigação, produto e avaliação.** É importante separar três etapas que possuem objetivos e evidências diferentes:

| Etapa | Finalidade | Natureza dos dados e evidências | Alcance das conclusões |
| --- | --- | --- | --- |
| Investigação experimental privada | Verificar, em testes controlados e autorizados, a possibilidade técnica dos riscos estudados. | Observações dos experimentos, inclusive quando envolveram informações reais dos próprios participantes e dispositivos. Os registros originais e as cópias tratadas permanecem restritos; nenhum registro visual de pessoas ou sessões do laboratório integra esta entrega. | Demonstração qualitativa de possibilidades técnicas em condições específicas, sem generalização para todos os dispositivos ou usuários. |
| Desenvolvimento e entrega da edição educativa | Converter o conhecimento adquirido em experiências interativas de prevenção. | Histórias, informações e consequências fictícias; nenhuma informação pessoal obtida no laboratório alimenta as simulações da versão final. | Demonstração do funcionamento da solução educativa, sem disponibilizar os mecanismos experimentais de captura. |
| Avaliação do impacto educacional | Verificar se a experiência melhora a compreensão dos riscos e a capacidade de tomar decisões protetivas. | Proposta futura de exercícios com situações sintéticas e resultados agregados, sem necessidade de dados pessoais. | Benefício esperado, ainda não mensurado. |

A realização dos experimentos privados foi uma etapa de investigação que auxiliou na fundamentação da proposta. O que se transportou dessa etapa para o produto foi o **conhecimento sobre os riscos**, não os dados obtidos nem as ferramentas operacionais de coleta. Relatar a possibilidade técnica de exposição não equivale a utilizar dados reais no funcionamento da aplicação final. Os registros tratados são documentação histórica, e não resultados de uma avaliação de aprendizagem ou prova de eficácia do Alyos na redução de golpes. Para os limites relativos ao histórico do repositório, consultar a [limites de publicação e histórico Git](#limites-de-publicação-e-histórico-git).

A documentação apresenta o objetivo, o comportamento observado e o aprendizado de cada prova de conceito, **não instruções de operação, convites ativos ou material que permita reutilizar os módulos experimentais**.

As evidências visuais históricas, incluindo versões previamente tratadas com ocultação opaca, permanecem no acervo privado. As experiências reproduzíveis da edição pública e as ilustrações fictícias do pitch são os materiais demonstrativos da entrega.

### Privacidade e localização

**Objetivo experimental.** Demonstrar que uma solicitação aparentemente simples, associada a uma oferta, pode envolver dados técnicos e geográficos que não são essenciais à finalidade anunciada.

**Comportamento registrado.** O painel privado apresentava informações associadas à rede do celular e ao dispositivo, uma estimativa de localização baseada na rede e, separadamente, a posição fornecida pelo aparelho quando essa permissão estava concedida. A interface permitia visualizar a diferença entre localização estimada e posição informada, inclusive em uma apresentação cartográfica. Segundo o relato do autor, durante os testes, quando a permissão de localização já havia sido concedida e se mantinha válida no navegador, a posição podia ser disponibilizada automaticamente, sem uma nova solicitação explícita de autorização. Esse comportamento depende das permissões vigentes e das configurações do aparelho e do navegador.

| Aspecto observado em ambiente privado | Representação na edição educativa |
| --- | --- |
| Informações técnicas e estimativas de posição, sem divulgar valores reais. | Painel de exemplo com dados fictícios; acessível na experiência Cupom de Natal. |

*As imagens históricas e os valores reais não foram transferidos para esta distribuição.*

**Interpretação.** A estimativa geográfica associada à rede e a localização fornecida pelo dispositivo são fontes distintas e não possuem a mesma precisão. O experimento evidencia que uma autorização técnica concedida anteriormente não equivale necessariamente a uma decisão consciente no momento de uma exposição posterior. Permissões concedidas de maneira desatenta podem permanecer válidas e permitir que informações de localização sejam disponibilizadas sem que o usuário perceba imediatamente. O resultado demonstra o risco associado à manutenção de permissões, não uma violação dos mecanismos de autorização do navegador; também não comprova rastreamento contínuo.

**Conversão educativa.** A versão pública substitui as informações reais por um conjunto fixo de dados fictícios. O visitante pode entender o risco sem conceder localização ou compartilhar informações do seu aparelho.

### Captura de imagem e permissões

**Objetivo experimental.** Mostrar a consequência concreta da exposição de imagem e áudio entre dois dispositivos mediante permissões do navegador, particularmente o risco de revelar características faciais, conversas e elementos do ambiente privado a terceiros.

**Comportamento registrado.** Segundo o relato do autor, o teste visual foi realizado com um amigo em outra residência. O autor autorizou o compartilhamento da câmera do próprio celular e o amigo visualizou a imagem em seu computador, em outro local. Uma fotografia mantida no acervo privado registra a demonstração e a presença da imagem recebida na tela do computador. O autor também relata que houve transmissão de áudio nos testes experimentais, embora ela tenha apresentado limitações técnicas mais frequentes do que a transmissão de imagem. A captura visual mostrou-se, portanto, mais consistente nas experiências relatadas. Não foram coletadas métricas comparativas de desempenho.

| Aspecto observado em ambiente privado | Representação na edição educativa |
| --- | --- |
| Compartilhamento visual em teste autorizado; relato de áudio com limitações. | Escolha fictícia de câmera e explicação sobre os riscos de permissões. |

*A fotografia, os rostos dos participantes e os registros de sessão permanecem privados.*

**Interpretação.** A exposição de imagem e áudio não exige necessariamente uma violação das permissões do navegador. Autorizações concedidas de maneira desatenta ou sem plena compreensão de sua finalidade podem comprometer a privacidade do usuário. Imagens do rosto e outros elementos do ambiente privado podem ser utilizados indevidamente por terceiros, inclusive em contextos relacionados ao reconhecimento facial. A fotografia documenta o compartilhamento visual autorizado; a ocorrência de transmissão de áudio é relatada pelo autor, não comprovada pela fotografia. Embora o experimento evidencie riscos associados à exposição de características faciais, não constitui prova de invasão do dispositivo, reconhecimento facial realizado, autenticação biométrica burlada ou fraude biométrica consumada.

**Conversão educativa.** A edição pública apresenta somente as opções fictícias de conceder ou recusar e a explicação dos riscos. Não utiliza mídia capturada nem solicita sensores do visitante.

### Autenticação e fornecimento de informações

**Objetivo experimental.** Investigar como a confiança em uma tela de acesso pode levar uma pessoa a fornecer informações a um destinatário diferente daquele que imaginava.

**Comportamento registrado.** A interface privada apresentou um registro de valores de demonstração fornecidos durante um teste realizado entre dispositivos. Os registros privados distinguem a interface inicial do resultado observado. O teste não representa login em um serviço oficial, acesso a conta real ou validação de credenciais de terceiros.

| Aspecto observado em ambiente privado | Representação na edição educativa |
| --- | --- |
| Recebimento de valores de teste informados voluntariamente em contexto experimental. | Validação exclusivamente local de entradas sintéticas, sem envio. |

*Os registros históricos, identificadores e valores de teste originais não foram transferidos para esta distribuição.*

**Interpretação.** Uma página com visual profissional pode induzir o preenchimento de dados sem que a pessoa verifique a origem. O pitch ilustra esse risco usando uma interface fictícia que remete a um serviço público; isso não constitui uma integração com o governo nem uma captura de credenciais reais comprovada.

**Conversão educativa.** O produto final aceita somente o formato de identificadores e códigos sintéticos, valida-os no próprio navegador e encerra o exercício sem transmissão das entradas.

### Evolução responsável do projeto

A separação entre pesquisa experimental e educação pública foi uma decisão deliberada de escopo. As provas de conceito ajudaram a estabelecer os riscos que precisam ser explicados; as experiências fictícias foram adotadas como a forma de transmitir esse conhecimento sem manter coleta ou compartilhamento real de informações no site.

| Aspecto | Laboratório privado — histórico | Edição pública — atual |
| --- | --- | --- |
| Propósito | Compreensão de riscos em testes controlados. | Aprendizagem preventiva aberta a visitantes. |
| Localização | Demonstração de categorias de dados técnicos e posição mediante permissão. | Endereço e localização fictícios predefinidos. |
| Câmera | Teste visual autorizado entre participantes. | Permissão e consequência simuladas; sem acesso a câmera ou microfone. |
| Formulário | Registro de valores de demonstração. | Validação de formato fictício, sem envio dos campos. |
| Rede | Experimentos históricos isolados da hospedagem educativa. | Sem endpoints de aplicação ou comunicação entre participantes nas simulações. |
| Evidências | Registros históricos tratados. | Exemplos e resultados fictícios renderizados na página. |

### Limites de publicação e histórico Git

Em 21/12/2026, como medida de precaução antes da submissão, o repositório original de desenvolvimento foi tornado privado. Seus históricos, branches e materiais permanecem preservados fora da distribuição pública. O repositório de entrega foi criado de forma independente: não é um fork, não incorpora commits experimentais e contém apenas o código educativo auditado, os testes pertinentes e os materiais revisados.

A investigação é descrita de modo qualitativo, sem replicar ferramentas, convites, dados, fotografias ou registros reais do laboratório. A possibilidade de exposição observada no ambiente experimental não constitui resultado de eficácia da aplicação final. A escolha de uma distribuição independente preserva a distinção entre a pesquisa privada e o produto educativo, em consonância com a minimização de informações e as [regras de participação do evento](https://github.com/thaissacarvalho/hackaton-natal-papo-de-dev/blob/main/docs/regras.md).

A alteração de visibilidade restringe acessos futuros ao repositório original, mas não permite afirmar que cópias previamente baixadas, se existirem, foram eliminadas.

## Referências e assistência de IA

### Referências

A implementação das histórias é autoral e fictícia. As referências abaixo fundamentam as orientações preventivas e os conceitos técnicos, não indicam parceria, certificação ou aprovação institucional.

**Prevenção e resposta**

- [CERT.br — Cartilha de Segurança para Internet](https://cartilha.cert.br/)
- [CERT.br — Fascículos de prevenção a fraudes e reação a golpes](https://cartilha.cert.br/fasciculos/)
- [Banco Central do Brasil — Vítima fez um Pix e caiu em um golpe](https://www.bcb.gov.br/meubc/faqs/p/vitima-fez-um-pix-e-caiu-em-um-golpe)
- [Banco Central do Brasil — Mecanismo Especial de Devolução (MED)](https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med)

**Tecnologias e privacidade**

- [MDN Web Docs — Geolocation API](https://developer.mozilla.org/pt-BR/docs/Web/API/Geolocation_API)
- [MDN Web Docs — Permissions-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy)
- [MDN Web Docs — Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
- [IANA — Domínio reservado .invalid](https://www.iana.org/domains/root/db/invalid.html)
- [RFC 5737 — IPv4 Address Blocks Reserved for Documentation](https://www.rfc-editor.org/rfc/rfc5737)
- [Three.js — Documentação](https://threejs.org/docs/)
- [esbuild — Documentação](https://esbuild.github.io/)
- [HostGator Brasil — Central de ajuda](https://suporte.hostgator.com.br/)

**Evento**

- [Papo de Dev RJ — Hackathon de Natal](https://papodedevrj.com/hackathon/)

### Autoria e assistência de IA

**Leonardo S. Souza**, participante individual do Hackathon de Natal 2026, responsável pela concepção, decisões de escopo, direcionamento técnico, desenvolvimento e publicação do Alyos.

O projeto contou com assistência de inteligência artificial na elaboração de código, documentação, testes e materiais de apresentação. O vídeo em motion design foi produzido com auxílio do Claude, com narração e legendas em português. As imagens históricas fornecidas pelo autor e as cópias tratadas permanecem no acervo privado; a entrega pública utiliza relatos e ilustrações fictícias.

O conteúdo apresentado nesta documentação distingue explicitamente o escopo implementado, as evidências observadas, o que foi validado tecnicamente e os objetivos de evolução que ainda não foram medidos.


---

**Alyos — Conhecer o risco é o primeiro passo para não se tornar uma vítima.**

[alyos.com.br](https://alyos.com.br/)
