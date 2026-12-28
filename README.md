# Verity

Vitrine dos meus aplicativos. A pessoa vê o que cada um faz, abre com um toque e aprende a colocar na tela inicial, sem passar por código.

**[Abrir a Verity](https://jaum8800.github.io/verity/)**

![Tela inicial da Verity](capa.png)

## Como adicionar ou atualizar um app

Tudo está em [`apps.json`](apps.json). Para criar um app novo, copie um bloco e troque os textos, o ícone e os prints.

- `versaoAutomatica`: endereço de um arquivo com `versao` e `novidades`. O Tá Vindo já tem um, então a versão dele muda sozinha aqui. Se ficar vazio, vale o que está em `versao`.
- `apk`: link do arquivo nas Releases. Com ele preenchido, aparece o botão "Baixar APK (Android)".
- `destaque`: qual app aparece no topo.
- Cada app tem um link próprio, como `verity/#mist`.

## Estrutura

```
index.html     página
estilo.css     visual, com tema claro e escuro
loja.js        monta a página a partir do apps.json
apps.json      dados dos aplicativos
apps/          ícones e prints reais de cada app
```

HTML, CSS e JavaScript, sem framework e sem etapa de build. Fonte [Archivo](https://github.com/Omnibus-Type/Archivo), licença OFL. Publicado pelo GitHub Pages.

Os prints do Mist usam dados de exemplo.

## Autor

João Vitor Sousa, [@jaum8800](https://github.com/jaum8800)
