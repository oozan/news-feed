import { JWT } from 'next-auth/jwt';

const AUTH0_REFRESH_TOKEN_API = `${process.env.AUTH0_ISSUER}/oauth/token`;

type Auth0TokenResponse = {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  scope: string;
  id_token: string;
};

export const refreshIfDue = async (token: JWT) => {
  const marginMilliseconds = 600_000; // 10 minutes

  if (Date.now() < (token.accessTokenExpires as number) - marginMilliseconds) {
    return token;
  }

  try {
    const url = AUTH0_REFRESH_TOKEN_API;
    const body = {
      client_id: process.env.AUTH0_CLIENT_ID || '',
      grant_type: 'refresh_token',
      client_secret: process.env.AUTH0_CLIENT_SECRET || '',
      refresh_token: token.refreshToken as string,
    };

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const refreshedTokens = (await response.json()) as Auth0TokenResponse;

    return {
      ...token,
      accessToken: refreshedTokens.access_token,
      acccessTokenExpires: Date.now() + refreshedTokens.expires_in * 1000,
      refreshToken: refreshedTokens.refresh_token ?? token.refreshToken,
    };
  } catch (error) {
    console.error('Token refresh error', error);

    return {
      ...token,
      error: 'RefreshAccessTokenError',
    };
  }
};
