/** The text of every catalog/<layer>/<id>.md, keyed by path; built by the plugin in vite.config.ts. */
declare module 'virtual:catalog-files' {
  const files: Record<string, string>;
  export default files;
}
