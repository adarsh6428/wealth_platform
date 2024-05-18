module.exports = {
    root: true,
    env: { browser: true, es2020: true },
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react/recommended',
        'airbnb',
        'airbnb/hooks',
        'prettier',
        'plugin:import/typescript',
        'plugin:@typescript-eslint/recommended',
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs'],
    parser: '@typescript-eslint/parser',
    plugins: ['react-refresh', 'react', '@typescript-eslint'],
    rules: {
        'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
        ],
        '@typescript-eslint/no-unused-vars': 'warn',
        'import/extensions': 'off',
        'import/prefer-default-export': 'off',
        'react/prop-types': 'off',
        'react/jsx-filename-extension': [1, { extensions: ['ts', '.tsx'] }],
        'react/function-component-definition': 'off',
        'react/style-prop-object': 'off',
        'react/jsx-props-no-spreading': 'off',
        'react/no-unstable-nested-components': 'warn', //turn this to "off" if it's fine
        'no-use-before-define': 'off',
        'react/require-default-props': 'off',
        'react/react-in-jsx-scope': 'off',
        'react/destructuring-assignment': 'off',
        'import/no-cycle': 'off',
        'no-shadow': 'off',
        'no-nested-ternary': 'off',
        'react-refresh/only-export-components': 'off',
        'react/no-unstable-nested-components': 'off',
        'consistent-return': 'off',
        'react/jsx-key': 'error',
        'no-nested-ternary': 'warn',
    },
    settings: {
        'import/resolver': {
            typescript: {}, // this loads <rootdir>/tsconfig.json to eslint
        },
    },
}
