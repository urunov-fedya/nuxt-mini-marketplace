// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Your custom configs here
  {
    rules: {
      semi: ['warn', 'never'],
      '@typescript-eslint/no-explicit-any': ['off'],
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-var-requires': 'warn',
      '@typescript-eslint/semi': ['off'],
      'no-extra-semi': 'warn',
      '@typescript-eslint/no-duplicate-imports': 'warn',
    },
  }
)
