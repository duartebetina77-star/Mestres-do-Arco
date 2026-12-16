# Mestres do Arco

Vitrine e trilhas de aprendizagem responsivas do guia digital Mestres do Arco. Soldagem e caldeiraria ficam em seções independentes, cada uma com leituras, vocabulário e quizzes interativos. O checkout é feito pela Kiwify; o site não recebe dados de cartão.

## Checkout configurado

O botão de compra está apontando para o checkout público da Kiwify. O preço exibido na vitrine é R$ 40,00; confirme que o preço no checkout e o material entregue na Kiwify correspondem à oferta.

O site inclui módulos introdutórios e quizzes separados sobre soldagem e caldeiraria. O conteúdo é informativo e não substitui treinamento prático, qualificação, normas ou supervisão profissional.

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
