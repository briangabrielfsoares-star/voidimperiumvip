# SHOPVOID V4.4 — Firebase Real

Esta versão troca o modo demo por Firebase:

- Firebase Authentication para cliente, vendedor e admin.
- Firestore para produtos, pedidos, reclamações e sites extras.
- Vendedor só consegue editar/excluir produtos onde `ownerEmail` é igual ao e-mail logado.
- Admin consegue gerenciar todos os produtos e pedidos.
- Carrinho continua local no navegador, como é comum em e-commerce.

## 1. Subir no GitHub/Vercel

Extraia o ZIP e envie para o GitHub os arquivos de dentro da pasta, deixando o `index.html` na raiz do repositório.

A raiz deve ficar assim:

```txt
index.html
src/
api/
firestore.rules
package.json
vercel.json
README.md
```

## 2. Variáveis na Vercel

Em Vercel > Project > Settings > Environment Variables, crie:

```env
ADMIN_EMAIL=briangabrielfsoares@gmail.com
ADMIN_NAME=Brian
ADMIN_ACCESS_CODE=crie-um-codigo-forte-somente-para-o-admin
```

Depois clique em **Redeploy**.

Não use senha de Gmail como `ADMIN_ACCESS_CODE`.

## 3. Firebase Authentication

No Firebase Console:

1. Vá em Authentication.
2. Ative Email/Password.
3. Crie um usuário admin com o e-mail:

```txt
briangabrielfsoares@gmail.com
```

A senha desse usuário fica só no Firebase Auth. Não coloque no GitHub.

## 4. Firestore Rules

No Firebase Console:

1. Vá em Firestore Database.
2. Abra a aba **Regras**.
3. Cole o conteúdo do arquivo `firestore.rules`.
4. Clique em **Publicar**.

## 5. Publicar catálogo padrão

Depois de entrar no admin do site:

1. Acesse `/#/admin`.
2. Faça login com e-mail admin, senha Firebase Auth e `ADMIN_ACCESS_CODE` da Vercel.
3. Clique em **Enviar catálogo padrão ao Firebase**.

Isso grava os produtos iniciais no Firestore.

## 6. Vendedores

O vendedor acessa `/#/seller`, cria uma loja com e-mail/senha e cadastra produtos.

As regras do Firestore impedem que um vendedor edite ou exclua produtos de outro vendedor.

## 7. Mercado Pago

O checkout Mercado Pago já está preparado em `api/create-payment.js`.

Para ativar cartão/Checkout Pro, configure na Vercel:

```env
MERCADO_PAGO_ACCESS_TOKEN=seu_access_token_do_mercado_pago
NEXT_PUBLIC_BASE_URL=https://seu-site.vercel.app
```

Nunca coloque o Access Token no GitHub.
