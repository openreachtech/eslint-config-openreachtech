# ESLint Config for Open Reach Tech Inc.

## Language

* [English](./README.md)
* [日本語](./README.ja.md)

## Overview

Open Reach Tech株式会社で使っている ESLint 設定です。

此のパッケージは、ESLint Flat Config と ECMAScript modules のみ対応しています。

## Installing

`.npmrc` に以下を追加してください。

```
@openreachtech:registry=https://npm.pkg.github.com
```

ESLint v9.31.0 以降と一緒に此のパッケージをインストールします。

```
npm install --save-dev \
  eslint \
  @openreachtech/eslint-config
```

## Composition

此のパッケージには、以下の ESLint コンフィギュレーションが含まれます。

| configuration | contains |
| :-- | :-- |
| core | ESLint standard rules without stylistic plugin rules |
| stylistic | ESLint stylistic plugin rules |
| jest | ESLint Jest plugin rules |
| jsdoc | ESLint JSDoc plugin rules |
| eslint-comments | ESLint eslint-comments plugin rules |
| openreachtech | ESLint Open Reach Tech Inc. plugin rules |
| ort-custom-coding | ESLint Open Reach Tech Inc. custom rules for coding |
| ort-custom-jest | ESLint Open Reach Tech Inc. custom rules for Jest |

### Custom Rules

| rule | description |
| :-- | :-- |
| `@ort/coding/no-await-as-logical-operand` | Prohibit an await as an operand of a logical expression |
| `@ort/coding/no-branch-in-getter` | Prohibit a branch statement in a getter |
| `@ort/jest/no-logic-in-describe` | Prohibit logic in a `describe()` |
| `@ort/jest/no-tagged-template-each` | Prohibit a tagged template table of `describe.each()` and `test.each()` |
| `@ort/jest/no-test-beside-describe` | Prohibit a `test()` beside a `describe()` |
| `@ort/jest/require-cases-name` | Require the array of the outermost `each()` to be named `cases` and of an inner one `~Cases` |
| `@ort/jest/require-inner-cases-keys` | Require the inner cases to hold the key their name says and no key of the outermost cases |
| `@ort/jest/require-member-describe` | Require the 2nd-level `describe()` of a class test to be named with a member notation |
| `@ort/jest/require-object-cases` | Require the elements of a case array to be objects |
| `@ort/jest/require-one-member-per-class-describe` | Require the top-level `describe()` of a class test to hold one member `describe()` |
| `@ort/jest/require-outer-cases-keys` | Require the keys of the outermost cases to be `label`, `override`, `input`, `tally`, `expected` or `~Cases` |
| `@ort/jest/require-padding-around-jest-blocks` | Require padding before and after a `describe()`, a `test()` and a hook |
| `@ort/jest/require-test-each-in-describe-each` | Require `test.each()` in `describe.each()` |
| `@ort/jest/require-top-level-describe` | Require the top-level `describe()` of a class test to be named with the class name |

全てのカスタムルールは `error` に設定されます。

Jest 用のカスタムルールは [(4) All Rules as is](#4-all-rules-as-is) で `tests/**/*.js` に適用されます。

##  Usage

### (1) Core Rules as is

コアルールだけをそのまま使う場合、`eslint.config.js` を以下の様に設定してください。

```js
// eslint.config.js
import coreConfiguration from '@openreachtech/eslint-config'

export default [
  // Configuration of core rules
  {
    ...coreConfiguration,

    rules: {
      ...coreConfiguration.rules,
    },
  },
]
```

### (2) Core Rules with Some Overriding Rules

コアルールの一部を上書きして使う場合、`eslint.config.js` を以下の様に設定してください。


```js
// eslint.config.js
import coreConfiguration from '@openreachtech/eslint-config'

export default [
  // Configuration of core rules
  {
    ...coreConfiguration,

    rules: {
      ...coreConfiguration.rules,

      'id-length': [
        'error',
        {
          min: 1, // <--- 👀 overriding (default value: 2)
          max: Infinity,
          properties: 'always',
          exceptions: [],
          exceptionPatterns: [],
        },
      ],
    },
  },
]
```

### (3) Core and Some Plugins Rules

コアルールとプラグインルールを使う場合、`eslint.config.js` を以下の様に設定してください。

```js
// eslint.config.js
import {
  coreConfig,
  stylisticPluginConfig,
  jestPluginConfig,
  jsdocPluginConfig,
  eslintCommentsPluginConfig,
  openreachtechPluginConfig,
} from '@openreachtech/eslint-config'

export default [
  // Configuration of core rules
  {
    ...coreConfig,

    rules: {
      ...coreConfig.rules,
    },
  },

  // Configuration of stylistic rules
  {
    ...stylisticPluginConfig,

    rules: {
      ...stylisticPluginConfig.rules,
    },
  },

  // Configuration of Jest rules
  {
    ...jestPluginConfig,

    rules: {
      ...jestPluginConfig.rules,
    },
  },

  // Configuration of JSDoc rules
  {
    ...jsdocPluginConfig,

    rules: {
      ...jsdocPluginConfig.rules,
    },
  },

  // Configuration of eslint-comments rules
  {
    ...eslintCommentsPluginConfig,

    rules: {
      ...eslintCommentsPluginConfig.rules,
    },
  },

  // Configuration of OpenReachTech rules
  {
    ...openreachtechPluginConfig,

    rules: {
      ...openreachtechPluginConfig.rules,
    },
  },
]
```

### (4) All Rules as is

私達の ESLint ルールをそのまま使う場合、`eslint.config.js` を以下の様に設定してください。

```js
// eslint.config.js
import openreachtechConfig from '@openreachtech/eslint-config.js'

export default [
  ...openreachtechConfig,
]
```

## License

本プロジェクトは Apache License 2.0 で公開されています。

詳細は [LICENSE ファイル](./LICENSE) を参照してください。

## Contributing

バグレポート、機能リクエスト、ルールセットの貢献を歓迎します。

GitHub Issues または Pull Request を通じてお気軽にご提案ください。

私たちはユーザーの期待に応えるよう活動しており、貢献を高く評価します。

```sh
% git clone https://github.com/openreachtech/eslint-config.git
% cd eslint-config
% npm install
% npm run lint
% npm test
```

## Copyright

© 2024 [Open Reach Tech株式会社](https://openreach.tech)
