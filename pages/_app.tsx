import { SessionProvider } from 'next-auth/react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Provider } from 'react-redux';

import { Auth } from '@blocks/auth/auth';
import { SyncReduxSession } from '@blocks/auth/sync-redux-session';
import { HandleLanguage } from '@blocks/handle-language/handle-language';
import store from '@redux/store';

import '../i18n/i18n';
import '../styles/globals.css';

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <Head>
        <title>news-feed</title>
        <meta name="description" content="news-feed portfolio application" />
      </Head>
      <SyncReduxSession />
      <HandleLanguage>
        <Auth>
          <Component {...pageProps} />
        </Auth>
      </HandleLanguage>
    </SessionProvider>
  );
}

export default function AppReduxWrapper(props: AppProps) {
  return (
    <Provider store={store}>
      <App {...props} />
    </Provider>
  );
}
