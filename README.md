# Fusion Eletrônicos — Catálogo

Projeto organizado para edição no VS Code.

## Estrutura

- `index.html` — conteúdo e estrutura do site.
- `css/style.css` — visual, tamanhos, cores, responsividade e animações.
- `js/script.js` — filtros, carrosséis, botões e interações.
- `images/` — imagens usadas pelo site.

## Como abrir

Abra a pasta `fusion-eletronicos` no VS Code. Para visualizar, abra `index.html` no navegador. Se usar a extensão **Live Server**, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Como modificar

### Textos e produtos
Abra `index.html` e use `Ctrl+F` (Windows) ou `Cmd+F` (Mac) para procurar o texto ou nome do produto. Altere somente o conteúdo desejado e salve.

### Cores, tamanhos e responsividade
Abra `css/style.css`. No começo do arquivo ficam as variáveis principais. Para ajustes de celular/tablet, procure por `@media`.

### Funções, setas e filtros
Abra `js/script.js`. Esse arquivo controla as interações do catálogo. Evite alterar nomes de classes/IDs no HTML sem atualizar o JavaScript correspondente.

### Trocar uma imagem
1. Coloque a nova foto dentro de `images/`.
2. No `index.html`, encontre a imagem atual, por exemplo `src="images/produto-01.jpg"`.
3. Troque apenas o nome pelo novo arquivo, por exemplo `src="images/fone-novo.jpg"`.
4. Prefira nomes sem espaços e sem acentos.

### Adicionar várias fotos ao mesmo produto
Use como referência um produto que já possui carrossel/setas. Duplique a estrutura das imagens e altere os caminhos em `src`. Preserve as classes, pois o `js/script.js` usa essas classes para navegar entre as fotos.

## GitHub

Depois de editar, salve os arquivos e faça commit/push pelo VS Code. O GitHub não atualiza sozinho apenas porque o arquivo foi salvo localmente: é necessário enviar (`push`) as alterações. Se o site estiver publicado com GitHub Pages a partir desse repositório/branch, ele será atualizado após o novo commit ser publicado.

## Importante

Não mova `style.css`, `script.js` ou a pasta `images` sem também atualizar os caminhos no `index.html`.
