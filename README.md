# Catalogo Leo Multimarcas

Projeto simples em HTML/CSS/JS para funcionar como catalogo de veiculos com:
- Vitrine publica dos carros
- Botao de detalhe de cada veiculo
- Botao para chamar no WhatsApp
- Painel da loja com login para cadastrar/editar/excluir veiculos

## Arquivos
- `index.html`
- `styles.css`
- `app.js`

## Como usar
1. Abra `index.html` no navegador.
2. Clique em **Acesso da loja**.
3. Login padrao:
   - Usuario: `admin`
   - Senha: `admin123`
4. Cadastre os veiculos com todos os dados.

## Loja e marca
- **Nome:** Léo Multimarcas1313
- **Avaliação:** 4,8 (73 avaliações)
- **Local:** Av. Siqueira Campos, 185 - Macuco, Santos - SP, 11015-301
- **Contato:** https://wa.me/5513991651107?text=Oi%20Leo%20Multimarcas ou (13) 99165-1107
- **Site oficial:** https://leomultimarcas1313.com
- **Paleta:** verde, branco e preto

## Conteúdo adicional
- `assets/logo.png`: logo oficial usada no hero.
- `assets/instagram/insta-*.png`: fotos recentes do Instagram exibidas na grade.
- Mapa incorporado via iframe apontando para Av. Siqueira Campos, 185 (Google Maps).

## Observacoes
- Os dados ficam salvos no `localStorage` do navegador.
- Troque a senha no arquivo `app.js` (constantes `ADMIN_USER` e `ADMIN_PASS`).
- Para cada veiculo, informe o WhatsApp no formato DDI+DDD+numero (ex.: `5511999999999`).
