import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/**
 * FSD 계층의 의존 방향(app → pages → features → entities → shared)을 강제한다.
 * 각 계층은 자신보다 위에 있는 계층을 import할 수 없다.
 */
const LAYERS = ['shared', 'entities', 'features', 'pages', 'app'];

const layerBoundaries = LAYERS.slice(0, -1).map((layer, index) => {
  const upperLayers = LAYERS.slice(index + 1);
  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: upperLayers.map((upper) => `@/${upper}/**`),
              message: `${layer} 계층은 상위 계층(${upperLayers.join(', ')})을 import할 수 없습니다.`,
            },
          ],
        },
      ],
    },
  };
});

export default tseslint.config(
  { ignores: ['dist', 'coverage'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  ...layerBoundaries,
  prettier,
);
