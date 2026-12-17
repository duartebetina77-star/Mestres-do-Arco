# Mestres do Trabalho

Vitrine responsiva do material preparatório Mestres do Trabalho. A página pública apresenta separadamente as trilhas planejadas de soldagem e caldeiraria, sem expor as aulas ou quizzes de demonstração. O checkout é feito pela Kiwify; o site não recebe dados de cartão.

## Checkout configurado

O botão de compra está apontando para o checkout público da Kiwify. O preço exibido na vitrine é R$ 40,00; confirme que o preço no checkout e o material entregue na Kiwify correspondem à oferta.

Cada trilha tem 114 módulos, totalizando 228 módulos planejados. O conteúdo completo ainda deve ser concluído e revisado tecnicamente antes de afirmar que está disponível integralmente. O site não apresenta o certificado como reconhecimento profissional.

Descreva a oferta como curso preparatório. O certificado emitido é de conclusão e pode não ser aceito por empresas; não o apresente como habilitação ou reconhecimento profissional.

Para trocar o checkout, abra `app.js` e atualize `checkoutUrl` com o novo link HTTPS:

   ```js
   const checkoutUrl = "https://pay.kiwify.com.br/NK7rZ0H";
   ```

Depois, publique o site novamente e teste o botão em celular e computador.

Não coloque senhas, tokens ou chaves privadas neste site; links públicos de checkout são adequados para essa configuração.

## Arquivos

- `index.html`: vitrine pública e descrição dos cursos preparatórios.
- `styles.css`: layout responsivo.
- `app.js`: link seguro do checkout e ano do rodapé.
- `.github/workflows/pages.yml`: publicação do site público no GitHub Pages.

Este é um site estático. A cobrança e a entrega do material devem corresponder à oferta e à configuração feitas na Kiwify. A estrutura dos cursos ainda está em desenvolvimento e revisão técnica; não apresente módulos planejados como conteúdo já disponível.
