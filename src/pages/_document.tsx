import { Html, Head, Main, NextScript } from 'next/document';
import { INTRO_SCRIPT } from '@/lib/intro';

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
