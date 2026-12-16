# Mestres do Arco

Vitrine responsiva do aplicativo Android Mestres do Arco, com checkout pela Kiwify. O site não recebe dados de cartão: o botão leva o comprador ao checkout hospedado pela Kiwify.

## Checkout configurado

O botão de compra está apontando para o checkout público da Kiwify. O preço exibido na vitrine é R$ 40,00; confirme que o preço no checkout e o APK e as instruções de acesso na área de entrega da Kiwify também estão corretos.

Para trocar o checkout, abra `app.js` e atualize `checkoutUrl` com o novo link HTTPS:

   ```js
   const checkoutUrl = "https://kiwify.app/seu-link";
   ```

Depois, publique o site novamente e teste o botão em celular e computador.

Não coloque senhas, tokens ou chaves privadas neste site; links públicos de checkout são adequados para essa configuração.

## Arquivos

- `index.html`: conteúdo e estrutura da página.
- `styles.css`: layout responsivo e estilos.
- `app.js`: link de checkout e ano do rodapé.

Este é um site estático; pode ser publicado em um serviço de hospedagem de páginas estáticas. A entrega do APK após a confirmação deve ser configurada na própria Kiwify.
