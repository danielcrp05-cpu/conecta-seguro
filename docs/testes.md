# Testes e Validação — Conecta Seguro

**Projeto:** O App que Falta — ACE VI  
**Curso:** Sistemas de Informação — UniCatólica  
**Semestre:** 2026.2  
**Responsável técnico:** Daniel Cláudio

## 1. Objetivo

Verificar o funcionamento das funcionalidades do Conecta Seguro, considerando sua usabilidade, responsividade, privacidade, disponibilidade e atendimento aos requisitos de confiabilidade definidos no escopo do projeto.

## 2. Ambiente de testes

- Ambiente local utilizando servidor HTTP do Python.
- Ambiente de produção utilizando GitHub Pages.
- Navegadores web.
- Computadores e dispositivos móveis.
- Condições de acesso com e sem conexão à internet.

## 3. Testes funcionais

| ID | Teste | Resultado obtido | Status |
|---|---|---|---|
| T01 | Execução local | Carregamento correto da aplicação | Aprovado |
| T02 | Acesso pelo GitHub Pages | Aplicativo disponível publicamente | Aprovado |
| T03 | Navegação entre seções | Todas as seções acessíveis | Aprovado |
| T04 | Questionário de segurança | Orientações apresentadas conforme as respostas | Aprovado |
| T05 | Orientações sobre aplicativos | Conteúdos exibidos corretamente | Aprovado |
| T06 | Orientações sobre golpes | Recomendações exibidas corretamente | Aprovado |
| T07 | Responsividade | Interface adaptada a diferentes telas | Aprovado |
| T08 | Funcionamento offline | Acesso sem conexão após carregamento inicial | Aprovado |
| T09 | Acesso sem cadastro | Utilização sem autenticação | Aprovado |
| T10 | Acesso em janela anônima | Carregamento correto da aplicação | Aprovado |
| T11 | Atualização do aplicativo | Versão atualizada disponibilizada corretamente | Aprovado |

## 4. Testes de confiabilidade

O aplicativo foi avaliado considerando os seguintes requisitos:

- **Segurança:** ausência de solicitações de permissões desnecessárias.
- **Privacidade:** ausência de coleta de dados pessoais pelo aplicativo.
- **Funcionamento:** interface responsiva e disponibilidade offline após o carregamento inicial.
- **Transparência:** apresentação clara da finalidade educativa e das limitações da solução.
- **Responsabilidade:** disponibilização do código-fonte, documentação, canal de contato e prazo de suporte.

## 5. Ocorrências e correções

Durante o desenvolvimento, foi identificado um comportamento relacionado ao armazenamento em cache pelo Service Worker, que mantinha temporariamente uma versão anterior da aplicação no navegador.

Como medida corretiva, foi atualizado o versionamento do cache. Após os ajustes e a realização de novos testes, foi confirmado o funcionamento da versão atualizada do aplicativo.

## 6. Validação com a comunidade

O link de acesso ao Conecta Seguro foi compartilhado com a comunidade, permitindo a utilização da solução desenvolvida. Os feedbacks recebidos foram positivos, embora limitados em quantidade.

A avaliação realizada teve caráter qualitativo, sem aplicação de instrumentos quantitativos de satisfação ou aprendizagem.

## 7. Resultado final

- Total de testes funcionais realizados: 11.
- Testes aprovados: 11.
- Testes reprovados: 0.
- Taxa de aprovação: 100%.

Os resultados obtidos demonstram que o Conecta Seguro atende aos requisitos funcionais definidos no escopo do MVP, encontrando-se apto para utilização pela comunidade dentro dos limites de sua proposta educativa e preventiva.