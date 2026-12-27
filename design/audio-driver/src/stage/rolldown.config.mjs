// one three for everything: the kit's old copy is swapped for the project's own, which the model loader belongs to
const N = new URL('../../../../node_modules/three/', import.meta.url).pathname, one = { name: 'one-three', resolveId: (id) => (id === 'three' || /three\/three\.module(\.min)?\.js$/.test(id) ? N + 'build/three.module.js' : id.startsWith('three/examples/') ? N + id.slice(6) : null) };
export default { input: process.env.IN, output: { file: process.env.OUT, format: 'iife', minify: !!process.env.MIN }, plugins: [one] };
