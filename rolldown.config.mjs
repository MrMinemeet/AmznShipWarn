import { defineConfig } from 'rolldown';

export default defineConfig({
  input: {
    content: 'amznshipwarn.js',
  },
  output: {
    dir: 'dist',
    entryFileNames: 'amznshipwarn.js',
    minify: true
  }
});