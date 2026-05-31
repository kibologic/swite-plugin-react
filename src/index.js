/**
 * swite-plugin-react
 * React support for the Swite build tool.
 * Status: in development — v0.1.0 stub
 */
export function reactPlugin(opts = {}) {
  return {
    name: 'swite-plugin-react',
    transform(code, id) {
      if (!id.endsWith('.tsx') && !id.endsWith('.jsx')) return null;
      // TODO: apply React JSX transform via esbuild
      return null;
    },
    configureServer(server) {
      // TODO: React Fast Refresh websocket integration
    },
  };
}
