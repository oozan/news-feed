import NextAuth, { AuthOptions, Session, User } from 'next-auth';
import { AdapterUser } from 'next-auth/adapters';
import { JWT } from 'next-auth/jwt';
import Auth0Provider from 'next-auth/providers/auth0';

import { refreshIfDue } from '@utils/refreshTokens';

const AUTH0_CUSTOM_CLAIMS_NAMESPACE = process.env.AUTH0_CUSTOM_CLAIMS_NAMESPACE || 'news-feed.dev';

const authOptions: AuthOptions = {
  debug: process.env.NODE_ENV === 'development',
  secret: process.env.AUTH0_SECRET || '',
  providers: [
    Auth0Provider({
      clientId: process.env.AUTH0_CLIENT_ID ?? '',
      clientSecret: process.env.AUTH0_CLIENT_SECRET ?? '',
      issuer: process.env.AUTH0_ISSUER,
      authorization: {
        params: {
          audience: encodeURI(process.env.AUTH0_APIM || ''),
          scope: 'openid email profile offline_access',
        },
      },
      idToken: true,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          organization: profile[`${AUTH0_CUSTOM_CLAIMS_NAMESPACE}/organization_name`],
          organizationId: profile[`${AUTH0_CUSTOM_CLAIMS_NAMESPACE}/organization_id`],
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && user) {
        return {
          accessToken: account.access_token,
          accessTokenExpires: (account.expires_at ?? 0) * 1000,
          refreshToken: account.refresh_token,
          data: user,
        };
      }

      return refreshIfDue(token);
    },
    async session({
      session,
      token,
    }: {
      session: Session & { accessToken?: string };
      user: User | AdapterUser;
      token: JWT;
    }) {
      session.accessToken = token.accessToken as string;
      session.user = token.data as User;

      return session;
    },
  },
};

export default NextAuth(authOptions);
