# Entendimento do projeto — Alyos

[← Apresentação do projeto](../README.md) · [Acessar a plataforma](https://alyos.com.br/)

**Hackathon de Natal — Papo de Dev RJ, 2026**  
**Tema:** Segurança Pública  
**Participante:** Leonardo S. Souza  
**Área de atuação:** Full Stack  
**Formato da entrega:** aplicação web de educação preventiva em segurança digital.  
**Identificação da revisão:** `ALYOS-HC2026-20261221-R2` · [manifesto da versão](versao-entregue.md).

Este documento responde às quatro perguntas obrigatórias da organização e complementa a documentação técnica do projeto. As funcionalidades disponíveis, as observações dos testes experimentais e os objetivos de evolução são identificados separadamente.

## 1. O que motivou você a fazer esse projeto?

**Resposta:**

Minha motivação foi compreender como a tecnologia pode contribuir para a prevenção de golpes digitais, especialmente aqueles que exploram a falta de familiaridade do usuário com o funcionamento da internet, a manipulação de sua confiança e o desconhecimento sobre as informações que ele compartilha.

A digitalização de atividades cotidianas, como pagamentos, compras, comunicação com familiares e acesso a serviços, tornou a segurança digital uma necessidade de pessoas com diferentes níveis de conhecimento tecnológico. Nesse contexto, um golpe nem sempre começa com a exploração de uma falha técnica: muitas vezes, começa com uma mensagem aparentemente legítima, um pedido urgente, uma oferta atraente ou uma solicitação de acesso pouco compreendida. O CERT.br apresenta orientações sobre identificação de fraudes, verificação de informações e prevenção de prejuízos ([B1](#b1--golpes-evite-fraudes-e-golpes-caiu-veja-o-que-fazer)).

Também me interessou investigar a diferença entre uma ação que o usuário considera inofensiva e as consequências que ela pode ter para sua privacidade. Uma pessoa pode fornecer informações em uma página cuja origem não verificou ou conceder uma permissão sem compreender sua finalidade. As funcionalidades de localização e mídia dos navegadores são recursos legítimos sujeitos a mecanismos de autorização; por isso, entender o significado de uma permissão é parte da segurança digital ([B3](#b3--geolocation-api) e [B4](#b4--mediadevicesgetusermedia)).

A partir dessa reflexão, desenvolvi o **Alyos** com a intenção de tornar esses conceitos compreensíveis para quem não possui formação em tecnologia. Em vez de apresentar somente recomendações, a plataforma permite experimentar situações fictícias, fazer escolhas, observar os resultados e descobrir as pistas que orientam uma decisão mais segura.

A edição pública é uma prévia educativa deliberadamente limitada dos riscos e das capacidades estudados no protótipo original, mantido em ambiente privado. É a solução final submetida ao Hackathon, e não uma ferramenta operacional de captura.

Durante o desenvolvimento, foram realizados experimentos privados para compreender riscos de exposição de informações associados à localização, à imagem, ao áudio e aos valores inseridos em interfaces. A parte experimental e a versão pública possuem finalidades distintas. A publicação foi limitada a simulações educativas processadas no navegador, sem funcionalidades de captura real. As observações históricas e suas limitações são apresentadas na [seção do laboratório experimental](../README.md#laboratório-experimental--versão-privada), sem reproduzir procedimentos operacionais ou expor os dados originais.

A motivação da etapa experimental foi investigar a possibilidade técnica dos riscos, em condições específicas de teste, para fundamentar as decisões de desenvolvimento. O laboratório privado não constitui a solução final entregue ao Hackathon. A contribuição dessa investigação para a aplicação educativa foi o conhecimento adquirido, sem reaproveitar os dados reais dos experimentos nas experiências públicas.

A escolha de não disponibilizar os módulos experimentais ao público faz parte da motivação do projeto: demonstrar que o conhecimento técnico deve ser acompanhado de responsabilidade. O objetivo do Alyos não é ensinar alguém a aplicar um golpe, mas ajudar pessoas a reconhecer os riscos e evitar se tornar vítimas.

A relação com a Segurança Pública está justamente nessa atuação preventiva: oferecer uma maneira de fortalecer a autonomia digital e a capacidade de identificar situações suspeitas antes que elas resultem em prejuízos ou exposição de informações.

## 2. Qual o impacto social do seu projeto?

**Resposta:**

O Alyos pretende contribuir para a prevenção de fraudes digitais mediante uma abordagem educativa acessível. Seu público inclui pessoas que utilizam aplicativos, serviços bancários e plataformas digitais, em especial aquelas que ainda não possuem familiaridade com mecanismos de fraude, verificação de identidade e permissões de acesso.

O projeto parte da ideia de que a vítima de um golpe não deve ser culpabilizada por desconhecer os mecanismos utilizados para manipulá-la. A educação preventiva pode oferecer ferramentas de decisão e apoiar uma reação mais consciente diante de situações de urgência, medo ou confiança.

### Quem pode se beneficiar?

| Público | Necessidade atendida |
| --- | --- |
| Pessoas com menor familiaridade digital | Compreender mensagens suspeitas, verificar informações e identificar riscos associados a permissões. |
| Estudantes | Desenvolver hábitos de segurança digital por meio de atividades interativas. |
| Familiares e responsáveis | Explicar situações cotidianas de fraude de maneira prática, sem constranger ou culpabilizar quem tem dúvidas. |
| Educadores e iniciativas comunitárias | Utilizar cenários fictícios em oficinas, projetos educativos e campanhas de conscientização. |
| Pessoas que já passaram por situações suspeitas | Consultar orientações iniciais e identificar canais institucionais para buscar ajuda. |

### O que muda para o usuário?

A principal mudança esperada é sair de uma relação passiva com informações de segurança para uma experiência de aprendizagem baseada em decisões. Ao longo das simulações, o visitante pode exercitar a pausa antes de agir, a conferência por outra fonte, a avaliação de permissões e a compreensão das possíveis consequências.

Por exemplo, ao explorar uma solicitação fictícia de transferência, o usuário aprende que uma foto de perfil não confirma a identidade de quem solicita dinheiro e que a conferência por um contato conhecido é diferente de confiar apenas nas informações fornecidas pelo solicitante. A plataforma também apresenta orientações de reação a incidentes. Para fraudes envolvendo Pix, remete o usuário aos canais oficiais do banco e às orientações do Banco Central, sem prometer recuperação de valores ([B2](#b2--vítima-fez-um-pix-e-caiu-em-um-golpe-e-med)).

Não há detector automático de fraude, intervenção em transações bancárias reais ou acompanhamento de incidentes pessoais. A contribuição é educativa e complementar às iniciativas e aos serviços oficiais de proteção.

### Como verificar se o benefício está acontecendo?

Proponho uma avaliação de aprendizagem com situações exclusivamente fictícias, organizada em três etapas:

1. **Avaliação inicial:** apresentar um conjunto breve de situações fictícias para identificar como os participantes reconhecem mensagens, solicitações e permissões suspeitas.
2. **Experiência educativa:** permitir que os participantes utilizem os cenários interativos do Alyos e consultem as explicações.
3. **Avaliação posterior:** aplicar situações equivalentes, sem repetir necessariamente os mesmos exemplos, e comparar os resultados agregados.

| Indicador | Forma de avaliação |
| --- | --- |
| Identificação de risco | Percentual de respostas corretas na identificação de indícios de fraude. |
| Escolha protetiva | Percentual de decisões que empregam verificação independente, recusa consciente ou confirmação em canal oficial. |
| Compreensão de permissões | Percentual de respostas corretas sobre quais informações um acesso pode expor. |
| Clareza da experiência | Avaliação voluntária, breve e sem dados pessoais sobre o entendimento das explicações. |

A comparação deve documentar o tamanho do grupo, as tarefas apresentadas e as limitações da avaliação. Os resultados podem ser registrados apenas de forma agregada, sem necessidade de nomes, documentos, contatos, localização ou dados pessoais dos participantes.

**Estado atual:** o impacto constitui um benefício esperado, acompanhado de uma proposta de verificação. Ainda não foram produzidas métricas de aprendizagem ou evidências de redução de fraudes no mundo real.

As observações do laboratório privado não são utilizadas como indicadores de impacto social. Elas demonstram possibilidades técnicas de exposição, não que a plataforma já tenha melhorado a capacidade de prevenção de seus usuários. A avaliação de aprendizagem proposta é independente dessa investigação e utilizará situações fictícias.

### Escalabilidade e adoção

O Alyos foi estruturado de maneira a não depender de cadastro, armazenamento de respostas ou banco de dados para executar as simulações públicas. Isso facilita sua distribuição inicial e o uso como recurso educativo.

Uma estratégia de expansão poderia começar com atividades de conscientização em escolas e centros comunitários, progredir para campanhas promovidas por organizações locais e, posteriormente, permitir a adaptação dos cenários para diferentes contextos e públicos.

A estrutura modular permite ampliar o catálogo de experiências fictícias e adaptar a linguagem sem reconstruir integralmente a plataforma. As ações de adoção institucional constituem propostas futuras, não parcerias já estabelecidas.

## 3. Como o seu projeto funciona?

**Resposta:**

O Alyos é uma aplicação web estática disponível em [alyos.com.br](https://alyos.com.br/), hospedada na HostGator. Seu funcionamento foi concebido para que o usuário possa aprender diretamente no navegador, sem instalar aplicativos, criar conta ou conceder acesso real aos sensores do dispositivo.

### Percurso principal do usuário

Ao acessar a página, o visitante encontra uma explicação introdutória sobre engenharia social e prevenção de golpes. Em seguida, pode selecionar uma experiência e interagir com situações fictícias.

As três conversas principais possuem um fluxo de aprendizagem organizado em quatro etapas:

| Etapa | O que o usuário faz | Resultado educativo |
| --- | --- | --- |
| **Decisão** | Analisa a situação e escolhe como agir, investigar ou verificar a informação. | Exercita o raciocínio antes de responder. |
| **Resultado** | Observa a consequência fictícia da escolha. | Compreende a relação entre a ação e o risco. |
| **Raio-X** | Conhece as três pistas relevantes da conversa e sua explicação. | Aprende a identificar sinais que poderiam passar despercebidos. |
| **Ajuda** | Consulta orientações e revisa o caminho percorrido. | Relaciona o aprendizado a situações semelhantes no cotidiano. |

O visitante pode repetir a experiência e comparar decisões diferentes. Ao encerrar o diálogo, o estado da conversa é descartado pela aplicação.

### Experiências disponíveis na edição pública

| Experiência | Finalidade educativa |
| --- | --- |
| **Pix divergente** | Reconhecer a falsa identidade, a urgência e a divergência no destino de um pagamento fictício. |
| **Código por SMS** | Entender por que não se deve compartilhar códigos de acesso e como verificar uma solicitação pelo canal oficial. |
| **Comprovante falso** | Compreender a importância de conferir o recebimento no extrato antes de entregar um produto. |
| **Cupom de Natal** | Visualizar informações fictícias de rede, aparelho e localização e refletir sobre a finalidade de uma solicitação. |
| **Captura de imagem** | Experimentar os resultados ilustrativos de permitir ou recusar acesso à câmera e ao microfone. |
| **Autenticação** | Compreender o risco de fornecer informações em uma interface aparentemente legítima, por meio de identificadores e códigos sintéticos. |

A edição final oferece seis experiências: três histórias com decisões e consequências e três demonstrações complementares de exposição de dados, com suas próprias interações. Estas últimas não seguem necessariamente todas as quatro etapas das conversas.

### Origem e tratamento dos dados

As histórias públicas, os valores monetários, os personagens, os resultados e as informações de exemplo foram criados especificamente para fins didáticos. Não são registros de transações, vítimas ou ocorrências reais.

A simulação de rede utiliza um endereço IPv4 do bloco reservado para documentação ([B6](#b6--ipv4-address-blocks-reserved-for-documentation)). O exercício de autenticação utiliza um domínio deliberadamente inválido ([B5](#b5--invalid-top-level-domain)) e um código com formato de demonstração, sem efetuar login ou validar uma conta verdadeira.

Não existe transmissão de respostas, localização, mídia ou credenciais para os módulos experimentais. Os resultados das simulações são produzidos localmente com base em conteúdo incorporado à própria aplicação. Não se deve confundir esse funcionamento com os registros técnicos que a infraestrutura de hospedagem possa manter.

### Laboratório experimental e escolha de segurança

A construção da edição educativa foi precedida por uma fase experimental privada, descrita detalhadamente no README. Essa fase examinou três categorias de riscos: exposição de informações técnicas e localização; exposição de imagem e áudio mediante permissões; e exposição de informações inseridas em uma interface.

Segundo o relato dos testes, permissões válidas previamente concedidas podiam levar à exposição de informações sem uma nova solicitação explícita. Também houve relato de transmissão audiovisual, com maiores limitações no áudio. Esses registros têm natureza experimental, e não demonstram invasão de dispositivos, violação biométrica ou eficácia mensurada contra um sistema de autenticação.

A edição entregue para uso público converte essas categorias de riscos em experiências fictícias. A aplicação não disponibiliza ferramentas operacionais de captura, pareamento entre dispositivos ou recebimento de informações reais dos visitantes.

**Delimitação da solução submetida:** o laboratório permanece privado e não integra o artefato educativo disponibilizado aos visitantes. Informações reais observadas nos testes não são fontes de dados das simulações nem são utilizadas para demonstrar a eficácia da edição final. As observações históricas descritas no README documentam a investigação e sua fundamentação técnica; os registros visuais e os dados experimentais permanecem privados e não integram o repositório de entrega. Não constituem resultados de uma pesquisa de aprendizagem. A edição final utiliza informações fictícias, e a futura avaliação de impacto foi proposta de maneira independente, com exercícios sintéticos e indicadores agregados.

Assim, distinguem-se a investigação experimental da possibilidade de exposição, a implementação e validação do software educativo e a futura avaliação de seu impacto social. A primeira fundamenta o problema; a segunda constitui a entrega; a terceira permitirá verificar os benefícios esperados.

### Tecnologias, arquitetura e validação

O projeto foi organizado por funcionalidades, com separação de componentes, estilos, lógica das histórias e recursos compartilhados. A edição de publicação contém somente os arquivos estáticos necessários às experiências educativas.

| Tecnologia | Motivo de utilização |
| --- | --- |
| HTML | Estruturar a página, os diálogos e as interações sem depender de um framework de interface. |
| SCSS/CSS | Organizar os estilos e construir uma apresentação responsiva e consistente. |
| JavaScript | Controlar as escolhas, os estados, a validação sintética e o feedback das experiências. |
| Three.js | Desenvolver a apresentação visual 3D complementar. |
| Node.js, npm e esbuild | Compilar e validar os recursos durante o desenvolvimento; não são necessários para executar a edição estática hospedada. |
| Apache/HostGator | Disponibilizar a página e configurar camadas complementares de proteção por políticas HTTP ([B7](#b7--content-security-policy-csp) e [B8](#b8--permissions-policy-header)). |
| Git/GitHub | Preservar o versionamento, o código publicado e os materiais de documentação. |

Os [fontes JavaScript exclusivamente educativos](../src/README.md) foram incluídos para revisão técnica e compilação reproduzível, separados dos arquivos de distribuição. Na revisão de 21/12/2026, a recompilação preservou o comportamento dos seis cenários: 38 estados e mensagens foram comparados com igualdade em DOM simulado; o bundle 3D permaneceu idêntico byte a byte. Na vistoria de produção de 21/12/2026, as seis experiências foram conferidas no domínio hospedado.

Na execução registrada durante o desenvolvimento, foram aprovados 30 testes da suíte geral e dois testes específicos do artefato estático. Na revisão do catálogo final, as seis experiências foram exercitadas com sucesso em DOM simulado e os dois bundles JavaScript passaram pela verificação sintática. Em 21/12/2026, a vistoria em produção verificou as seis experiências, o Raio-X e as orientações de ajuda das conversas, os exemplos fixos de privacidade, a escolha fictícia de câmera, a autenticação de teste e a limpeza de seus campos. O catálogo não contém o cenário de link enganoso. A cena 3D é complementar; o ambiente cloud utilizou a alternativa visual estática quando WebGL estava indisponível.

O domínio respondeu por HTTPS, com redirecionamento de HTTP para HTTPS, certificado Let’s Encrypt válido até 18/03/2027, TLS 1.2/1.3 e nota A no [relatório SSL Labs](https://www.ssllabs.com/ssltest/analyze.html?d=alyos.com.br) na data da vistoria. A estrutura pública da HostGator foi conferida, incluindo os sete arquivos esperados e a configuração de segurança. A versão apresentada possui identificação própria e [manifesto de publicação](versao-entregue.md). O repositório de desenvolvimento original ficou privado, enquanto esta distribuição Git independente reúne somente o código educativo e os materiais revisados.

Os resultados são verificações técnicas pontuais, não auditoria independente de segurança, validação sistemática de todos os navegadores ou medição de impacto pedagógico.

As limitações técnicas e os procedimentos de execução e conferência estão documentados no [README](../README.md#limitações-e-próximos-passos).

## 4. Faça o pitch do seu projeto

**Resposta:**

### Pitch em vídeo

**Formato escolhido:** vídeo narrado de até 1 minuto e 30 segundos, com legendas em português.

[![Alyos — Conhecer o risco é o primeiro passo para não se tornar uma vítima](media/pitch-capa.jpg)](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing)

**[Assistir ao pitch — Google Drive (1 min 30 s)](https://drive.google.com/file/d/1R-XFm-V59Jc9XWjXnS3oBDpSaSRH3wpi/view?usp=sharing)**  
[Legendas da narração em português](media/alyos-pitch.pt-BR.srt)

O pitch utiliza o Google Drive como acesso principal, configurado para leitura por qualquer pessoa com o link. A reprodução foi iniciada na vistoria de 21/12/2026; o arquivo MP4 preparado foi verificado com duração de 90 segundos e áudio AAC. A documentação e o vídeo devem permanecer acessíveis e inalterados até 25/12/2026 após a submissão.

### Apresentação da proposta

Todos os dias, pessoas utilizam a internet para se comunicar, realizar pagamentos e solucionar necessidades do cotidiano. Mas você conseguiria reconhecer uma tentativa de golpe antes de responder a uma mensagem, fornecer uma informação ou conceder uma permissão?

O **Alyos** nasceu para tornar a segurança digital mais acessível. É uma plataforma educativa que transforma situações inspiradas em golpes em experiências interativas. O usuário pode tomar decisões, observar consequências fictícias, investigar os sinais de risco e aprender como se proteger.

A iniciativa explora também a exposição de informações associadas à localização, à câmera e ao preenchimento de dados em interfaces. As pesquisas experimentais ajudaram a compreender esses riscos, e a decisão de disponibilizar somente simulações locais com dados fictícios colocou a responsabilidade tecnológica no centro da solução.

O Alyos pode ser utilizado por pessoas com diferentes níveis de familiaridade digital e, futuramente, por escolas, comunidades e campanhas de conscientização. A proposta é fortalecer a autonomia do usuário, tornando o conhecimento de segurança mais prático, compreensível e acessível.

Na era digital, proteger nossas informações começa por entender como elas podem ser expostas.

**Alyos — Conhecer o risco é o primeiro passo para não se tornar uma vítima.**

[Conheça a plataforma em alyos.com.br](https://alyos.com.br/).

## Bibliografia

As referências abaixo sustentam conceitos de segurança digital, orientações preventivas e decisões técnicas. Os resultados experimentais e os registros de testes do Alyos são observações próprias do projeto, não resultados extraídos das fontes externas. As referências B1–B8 são associadas ao longo das respostas; as datas de acesso e a informação utilizada constam nos registros abaixo.

### B1 — Golpes: Evite Fraudes e Golpes: Caiu? Veja o que Fazer?

- **Autor ou instituição:** CERT.br / NIC.br.
- **Publicação:** fascículos da Cartilha de Segurança para Internet; data individual não especificada neste registro.
- **Link:** https://cartilha.cert.br/fasciculos/
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** importância da verificação de identidade, canais e informações antes de agir; prevenção e reação a fraudes digitais.
- **Onde foi utilizada:** perguntas 1 e 2, elaboração das orientações de prevenção.

### B2 — Vítima fez um Pix e caiu em um golpe e MED

- **Autor ou instituição:** Banco Central do Brasil.
- **Publicação:** FAQ sobre vítimas de golpes e FAQ sobre o Mecanismo Especial de Devolução, atualizadas em 2026.
- **Links:** [Vítima fez um Pix e caiu em um golpe](https://www.bcb.gov.br/meubc/faqs/p/vitima-fez-um-pix-e-caiu-em-um-golpe) · [O que é e como funciona o MED](https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med).
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** necessidade de procurar a instituição financeira competente, possibilidade de análise por meio do MED e distinção entre procedimento de devolução e garantia de ressarcimento.
- **Onde foi utilizada:** pergunta 2 e orientações do cenário Pix divergente.

### B3 — Geolocation API

- **Autor ou instituição:** MDN Web Docs / contribuidores.
- **Publicação:** documentação técnica web, atualizada continuamente.
- **Link:** https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** natureza do recurso de localização do navegador e necessidade de controle de permissões.
- **Onde foi utilizada:** perguntas 1 e 3, contextualização dos riscos de privacidade.

### B4 — MediaDevices.getUserMedia()

- **Autor ou instituição:** MDN Web Docs / contribuidores.
- **Publicação:** documentação técnica web, atualizada continuamente.
- **Link:** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** possibilidade de utilização de recursos de mídia mediante permissões e importância do controle de acesso.
- **Onde foi utilizada:** perguntas 1 e 3, fundamentação da educação sobre câmera e microfone.

### B5 — .invalid Top-Level Domain

- **Autor ou instituição:** Internet Assigned Numbers Authority (IANA).
- **Publicação:** Root Zone Database, registro de domínio de uso especial.
- **Link:** https://www.iana.org/domains/root/db/invalid.html
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** uso de domínio reservado, deliberadamente inválido, em exemplos de autenticação sintética.
- **Onde foi utilizada:** pergunta 3, origem dos dados fictícios.

### B6 — IPv4 Address Blocks Reserved for Documentation

- **Autor ou instituição:** J. Arkko, M. Cotton e L. Vegoda; RFC Editor / IETF.
- **Publicação:** RFC 5737, janeiro de 2010.
- **Link:** https://www.rfc-editor.org/rfc/rfc5737
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** existência de blocos IPv4 reservados para documentação e exemplos técnicos.
- **Onde foi utilizada:** pergunta 3, exemplo de rede do Cupom de Natal.

### B7 — Content Security Policy (CSP)

- **Autor ou instituição:** MDN Web Docs / contribuidores.
- **Publicação:** documentação técnica web, atualizada continuamente.
- **Link:** https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** finalidade da política de restrição de recursos e comportamentos do navegador como camada complementar de proteção.
- **Onde foi utilizada:** pergunta 3, fundamentação das medidas de segurança da edição estática.

### B8 — Permissions-Policy header

- **Autor ou instituição:** MDN Web Docs / contribuidores.
- **Publicação:** documentação técnica web, atualizada continuamente.
- **Link:** https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy
- **Data de acesso:** 20/12/2026.
- **Informação utilizada:** possibilidade de restringir o uso de recursos do navegador através de política HTTP, sujeita a suporte e configuração efetiva.
- **Onde foi utilizada:** pergunta 3, fundamentação da separação entre permissões simuladas e acesso real.

---

[Voltar ao README](../README.md) · [Acessar o Alyos](https://alyos.com.br/)
