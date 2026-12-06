import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {files:['docs/*.js'], languageOptions:{globals:globals.browser}},
  {files:['*.js','scripts/*.mjs'], languageOptions:{globals:globals.node}},
  {files:['tests/*.js'], languageOptions:{globals:{...globals.node,...globals.browser}}},
];
