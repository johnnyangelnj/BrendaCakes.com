import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="BrendaCakes - Handcrafted celebration cakes and artisan granola. Every moment is worth celebrating." />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
