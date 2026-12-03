# Conecta Seguro

**Mais confiança na sua vida digital.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![ACE VI](https://img.shields.io/badge/ACE%20VI-2026.2-124b63)

O Conecta Seguro é um MVP educacional de segurança digital, desenvolvido no contexto da Atividade Curricular de Extensão VI (ACE VI) — **O App que Falta**, do curso de Sistemas de Informação da UniCatólica. A aplicação web responsiva oferece orientações práticas para reconhecer sinais de golpes, instalar aplicativos com segurança e lidar com problemas comuns no celular.

## Informações do projeto

| Informação | Descrição |
| --- | --- |
| Instituição de ensino | UniCatólica |
| Curso | Sistemas de Informação |
| Disciplina | ACE VI — O App que Falta |
| Semestre | 2026.2 |
| Professor orientador | Prof. Me. Ronildo Silva |
| Instituição parceira | Escola Rainha da Paz — Quixadá/CE |
| Situação | MVP implementado, em fase de validação |

## Contexto e problema identificado

A escuta inicial realizada na Escola Rainha da Paz em 30/11/2026 registrou dificuldades relacionadas à confiabilidade digital. No instrumento original, os cinco participantes relataram algum incidente envolvendo celular ou aplicativos.

| Incidente relatado | Registros entre os cinco participantes |
| --- | ---: |
| Lentidão ou travamentos | 5 |
| Anúncios abrindo sozinhos | 5 |
| Aquecimento ou consumo rápido de bateria | 5 |
| Aplicativos difíceis de desinstalar | 5 |
| Perda de contatos | 5 |
| Formatação com perda de dados | 4 |
| Invasão de redes sociais | 3 |
| Perda de conversas ou histórico | 3 |
| Clonagem ou roubo de WhatsApp | 2 |
| Compra não reconhecida | 1 |
| Uso indevido do nome para pedir dinheiro | 1 |

As categorias admitem múltiplas respostas. Esses números descrevem apenas a escuta inicial, não representam toda a comunidade e não comprovam a presença de vírus. A escolha do MVP é uma proposta baseada nesses incidentes.

## Objetivos

**Objetivo geral:** promover a autonomia e a confiança no uso de tecnologias digitais por meio de orientações acessíveis e práticas.

**Objetivos específicos:**

- Auxiliar na identificação de sinais de mensagens fraudulentas.
- Incentivar a instalação de aplicativos por fontes confiáveis e o uso consciente de permissões.
- Orientar sobre problemas comuns em dispositivos móveis e ações iniciais após golpes.
- Facilitar o acesso ao conteúdo em diferentes tamanhos de tela e em condições de conexão instável.

## Funcionalidades

| Recurso | Descrição |
| --- | --- |
| Mensagem suspeita | Questionário de cinco perguntas com respostas Sim, Não ou Não sei e orientação conforme os sinais identificados. |
| Aplicativos seguros | Guias sobre lojas oficiais, permissões, atualizações e proteção de contas. |
| Meu celular está estranho | Orientações sobre anúncios, lentidão, bateria e aplicativos difíceis de remover. |
| Sofri um golpe | Primeiros passos para reduzir danos e procurar canais oficiais. |
| Privacidade | Explicação sobre processamento local e cache. |
| Acesso offline | Cache dos recursos estáticos após instalação bem-sucedida do Service Worker. |

O aplicativo é educativo: não é antivírus, não analisa tecnicamente links ou arquivos e não garante que uma mensagem seja segura.

## Tecnologias utilizadas

- **HTML5:** estrutura semântica e conteúdo.
- **CSS3:** layout responsivo para celulares, tablets e computadores.
- **JavaScript:** questionário, orientações interativas e estado de conexão.
- **Service Worker e Cache API:** acesso offline aos recursos estáticos.
- **Web App Manifest:** metadados para instalação quando suportada pelo navegador.
- **Git e GitHub:** versionamento e colaboração.

Não há backend, banco de dados, dependências externas de execução ou necessidade de cadastro.

## Estrutura do repositório

```text
conecta-seguro/
├── index.html
├── style.css
├── app.js
├── sw.js
├── manifest.json
├── icon.svg
├── .gitignore
├── README.md
└── docs/
    ├── escopo.md
    └── testes.md
```

A pasta `docs/` contém o escopo preliminar e o roteiro de testes do MVP.

## Como executar localmente

Pré-requisitos: Git (para clonar), Python 3 e um navegador moderno.

```bash
git clone https://github.com/danielcrp05-cpu/conecta-seguro.git
cd conecta-seguro
python -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000). Para encerrar o servidor, pressione `Ctrl + C` no terminal.

Também é possível abrir `index.html` diretamente para consultar a interface, mas o Service Worker requer localhost ou HTTPS.

## Como utilizar

1. Abra a aplicação e escolha um dos guias da tela inicial.
2. Para avaliar uma mensagem suspeita, responda às cinco perguntas sem informar dados pessoais.
3. Consulte a orientação apresentada e confirme a origem da mensagem por um canal oficial.
4. Utilize os demais guias conforme a necessidade.

## Segurança, privacidade e confiabilidade

- Não solicita câmera, localização, contatos ou outras permissões especiais.
- Não exige login nem solicita senhas ou informações bancárias.
- As respostas do questionário são processadas no navegador, sem envio ou gravação pelo aplicativo.
- O cache armazena recursos estáticos do site. A hospedagem pode registrar dados técnicos de acesso.
- O acesso offline depende de um primeiro carregamento online e da instalação do cache; pode deixar de funcionar se os dados do navegador forem removidos.
- A interface oferece navegação por teclado, campos rotulados e mensagens de resultado acessíveis; a acessibilidade ainda deve ser validada em testes.

## Publicação

Repositório: [danielcrp05-cpu/conecta-seguro](https://github.com/danielcrp05-cpu/conecta-seguro).

A publicação pelo GitHub Pages está pendente. Para ativá-la, acesse **Settings → Pages → Deploy from a branch**, selecione `main` e `/ (root)` e salve. O endereço previsto é `https://danielcrp05-cpu.github.io/conecta-seguro/`, sujeito à confirmação após a publicação.

## Validação e entrega

## Validação e entrega do MVP

O Conecta Seguro foi desenvolvido com base nos problemas
de segurança digital identificados durante a etapa de
escuta da comunidade.

A aplicação foi projetada considerando os seguintes
critérios:

- Facilidade de utilização.
- Interface responsiva e intuitiva.
- Segurança e privacidade dos usuários.
- Funcionamento offline após o carregamento inicial.
- Compatibilidade com dispositivos móveis e computadores.
- Linguagem acessível à comunidade.

A validação do MVP contempla testes de navegação,
funcionalidade, responsividade e disponibilidade offline,
além da avaliação da solução junto aos beneficiários.

A entrega do aplicativo será acompanhada de orientações
de utilização, visando promover a autonomia e a
conscientização sobre segurança digital.

Para mais informações, consulte o
[roteiro de testes](docs/testes.md).

## Equipe

- Daniel Cláudio
- Kelton Santos
- Júlio Moraes
- Kauan Deivid
- Bruno Siqueira

**Professor orientador:** Prof. Me. Ronildo Silva.

Cada integrante deve registrar suas contribuições reais no histórico Git. Para enviar alterações, utilize `git add`, `git commit` com uma descrição da contribuição e `git push`.

## Suporte e manutenção

Ainda não existe um canal oficial de suporte. A equipe deverá definir e comunicar um contato antes da entrega ao beneficiário, conforme os requisitos da ACE VI. O suporte acadêmico da equipe está limitado ao semestre 2026.2; não há compromisso de manutenção permanente.

Ao alterar os recursos estáticos, atualize a versão do cache em `sw.js` e teste novamente o acesso online e offline.

---

**Conecta Seguro — ACE VI | Sistemas de Informação | UniCatólica | 2026.2**
