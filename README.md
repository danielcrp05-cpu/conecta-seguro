# Conecta Seguro — ACE VI

MVP educacional responsivo para orientação sobre segurança digital. Proposta provisória, a validar com respostas reais do bloco G e com o beneficiário. Não é antivírus nem verificador técnico de URLs.

## Executar

Sem dependências. Na pasta do projeto, execute `python -m http.server 8000` e abra http://localhost:8000. Também é possível abrir index.html diretamente, mas o cache offline exige HTTPS ou localhost.

## Publicar no GitHub

Crie um repositório vazio na sua conta. Na pasta extraída, execute:

```sh
git remote add origin https://github.com/SEU-USUARIO/conecta-seguro.git
git branch -M main
git push -u origin main
```

Em Settings > Pages, escolha Deploy from a branch, main e / (root). Aguarde a URL fornecida pelo GitHub. Se preferir não aproveitar o commit inicial, copie os arquivos sem a pasta .git para um novo repositório.

## Estrutura

- index.html: conteúdo e interface
- style.css: layout responsivo e acessibilidade
- app.js: questionário e estado de conexão
- sw.js, manifest.json, icon.svg: recursos offline e instalação quando suportada
- docs/escopo.md: escopo preliminar
- docs/testes.md: roteiro de validação

## Confiabilidade

Sem cadastro, permissões especiais ou envio de respostas. O cache guarda somente recursos estáticos. A hospedagem pode registrar dados técnicos. O questionário não certifica segurança. O offline depende de primeiro acesso online e cache instalado. Ao atualizar recursos, altere a versão do cache em sw.js.

## Equipe e suporte

ACE VI, Sistemas de Informação, UniCatólica, 2026.2. Confirmar nomes, canal de suporte e beneficiário antes da entrega. Suporte limitado ao semestre. O histórico inicial é de geração do projeto; cada integrante deve registrar suas contribuições reais, sem fabricar commits.

## Validação

Confirmar demanda real, verificar soluções existentes, testar no aparelho do beneficiário, realizar treinamento e colher termo e relato de impacto reais. Nenhuma validação de campo é alegada neste repositório.
