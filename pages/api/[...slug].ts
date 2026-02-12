import { createProxyMiddleware } from 'http-proxy-middleware';

const { BACKEND_URL_APIM, NEXT_PUBLIC_IS_LOCAL_BACKEND, BACKEND_URL_GOTENBERG } = process.env;
const isLocalBackend = NEXT_PUBLIC_IS_LOCAL_BACKEND?.toLocaleLowerCase() === 'true';

interface IncomingHeaders {
  ['x-api-endpoint']: string;
}

const customRouter = (req: Partial<Request>) => {
  const { headers } = req;
  const endpointHeaderValue = (headers as unknown as IncomingHeaders)?.['x-api-endpoint'];

  if (endpointHeaderValue === 'getPdfPreview') {
    return BACKEND_URL_GOTENBERG;
  }

  return isLocalBackend ? 'http://host.docker.internal:4001' : BACKEND_URL_APIM;
};

const proxy = createProxyMiddleware({
  router: customRouter,
  secure: true,
  changeOrigin: true,
  pathRewrite: { '^/api/pdf-preview': '', '^/api': '' },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onProxyRes: (proxyRes: any, req: any) => {
    const exchange = `[HPM] ${req.method} ${req.url} -> ${proxyRes.req.protocol}//${proxyRes.req.host}${proxyRes.req.path} [${proxyRes.statusCode}]`;
    console.log(exchange);
  },
});

export default proxy;

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};
