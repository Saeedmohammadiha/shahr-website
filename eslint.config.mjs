import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import {
  defineConfig, globalIgnores,
} from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import importPlugin from "eslint-plugin-import";
import {
  configs as perfectionistConfigs,
} from "eslint-plugin-perfectionist";
import {
  configs as tsConfigs,
} from "typescript-eslint";

export default defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: [
      "**/*.{js,jsx,mjs,ts,tsx,mts,cts}",
    ],
    name: "shahr/react",
    rules: {
      "react/jsx-uses-react": "off",
    },
  },
  {
    name: "shahr/javascript",
    rules: {
      "accessor-pairs": "error",
      "array-callback-return": [
        "error",
        {
          allowImplicit: true,
          checkForEach: true,
        },
      ],
      "arrow-body-style": [
        "error",
        "always",
      ],
      curly: [
        "error",
        "all",
      ],
      "default-case": "error",
      "default-case-last": "error",
      "default-param-last": "error",
      eqeqeq: "error",
      "max-params": [
        "error",
        3,
      ],
      "new-cap": "error",
      "no-constructor-return": "error",
      "no-duplicate-imports": [
        "error",
        {
          includeExports: true,
        },
      ],
      "no-else-return": "error",
      "no-empty": [
        "error",
        {
          allowEmptyCatch: true,
        },
      ],
      "no-empty-pattern": [
        "error",
        {
          allowObjectPatternsAsParameters: true,
        },
      ],
      "no-labels": "error",
      "no-lonely-if": "error",
      "no-loop-func": "error",
      "no-multi-assign": "error",
      "no-multi-str": "error",
      "no-new": "error",
      "no-plusplus": "error",
      "no-promise-executor-return": "error",
      "no-proto": "error",
      "no-restricted-exports": [
        "error",
        {
          restrictDefaultExports: {
            defaultFrom: true,
            direct: false,
            named: true,
            namedFrom: true,
            namespaceFrom: true,
          },
        },
      ],
      "no-return-assign": "error",
      "no-self-compare": "error",
      "no-shadow": "error",
      "no-throw-literal": "error",
      "no-unneeded-ternary": "error",
      "no-unused-vars": [
        "error",
        {
          caughtErrors: "none",
        },
      ],
      "no-useless-catch": "off",
      "no-useless-constructor": "error",
      "no-useless-rename": "error",
      "no-var": "error",
      "no-void": [
        "error",
        {
          allowAsStatement: true,
        },
      ],
      "object-shorthand": [
        "error",
        "always",
      ],
      "symbol-description": "error",
      "valid-typeof": [
        "error",
        {
          requireStringLiterals: true,
        },
      ],
      yoda: "error",
    },
  },
  {
    extends: [
      tsConfigs.strictTypeChecked,
      tsConfigs.stylisticTypeChecked,
    ],
    files: [
      "**/*.ts",
      "**/*.tsx",
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    name: "shahr/typescript",
    rules: {
      "@typescript-eslint/consistent-type-exports": [
        "error",
        {
          fixMixedExportsWithInlineTypeSpecifier: true,
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          disallowTypeAnnotations: true,
          fixStyle: "inline-type-imports",
          prefer: "type-imports",
        },
      ],
      "@typescript-eslint/default-param-last": "error",
      "@typescript-eslint/naming-convention": [
        "error",
        {
          format: [
            "camelCase",
          ],
          leadingUnderscore: "allow",
          selector: "parameter",
        },
        {
          format: [
            "camelCase",
            "PascalCase",
          ],
          leadingUnderscore: "forbid",
          selector: "default",
          trailingUnderscore: "forbid",
        },
        {
          format: [
            "camelCase",
            "PascalCase",
          ],
          selector: "function",
        },
        {
          format: [
            "camelCase",
          ],
          leadingUnderscore: "forbid",
          selector: "memberLike",
        },
        {
          format: [
            "camelCase",
            "PascalCase",
          ],
          selector: "import",
        },
        {
          format: [
            "PascalCase",
          ],
          selector: "interface",
        },
        {
          format: [
            "PascalCase",
          ],
          selector: "typeLike",
        },
        {
          format: [
            "PascalCase",
          ],
          selector: "enumMember",
        },
        {
          format: [
            "PascalCase",
          ],
          prefix: [
            "T",
          ],
          selector: "typeParameter",
        },
        {
          format: [
            "camelCase",
            "PascalCase",
          ],
          selector: "variable",
          types: [
            "function",
          ],
        },
        {
          format: [
            "PascalCase",
          ],
          prefix: [
            "is",
            "has",
            "can",
            "did",
            "will",
            "should",
          ],
          selector: "variable",
          types: [
            "boolean",
          ],
        },
        {
          format: null,
          selector: "property",
        },
      ],
      "@typescript-eslint/no-empty-function": "error",
      "@typescript-eslint/no-empty-object-type": [
        "error",
        {
          allowInterfaces: "always",
        },
      ],
      "@typescript-eslint/no-invalid-void-type": [
        "error",
        {
          allowInGenericTypeArguments: true,
        },
      ],
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/no-unnecessary-condition": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          ignoreRestSiblings: true,
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        {
          allowAny: false,
          allowBoolean: true,
          allowNever: false,
          allowNullish: true,
          allowNumber: true,
          allowRegExp: false,
        },
      ],
      "default-param-last": "off",
      "no-shadow": "off",
    },
  },
  {
    files: [
      "**/*.{js,jsx,mjs,ts,tsx,mts,cts}",
    ],
    name: "shahr/imports",
    rules: {
      ...importPlugin.configs.recommended.rules,
      "import/consistent-type-specifier-style": [
        "error",
        "prefer-inline",
      ],
      "import/newline-after-import": "error",
      "import/no-absolute-path": "error",
      "import/no-commonjs": "error",
      "import/no-cycle": "error",
      "import/no-deprecated": "error",
      "import/no-duplicates": [
        "error",
        {
          "prefer-inline": true,
        },
      ],
      "import/no-empty-named-blocks": "error",
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: true,
          optionalDependencies: false,
          peerDependencies: true,
        },
      ],
      "import/no-mutable-exports": "error",
      "import/no-named-as-default": "error",
      "import/no-named-as-default-member": "error",
      "import/no-named-default": "error",
      "import/no-self-import": "error",
      "import/no-unresolved": [
        "error",
        {
          // Next.js resolves this marker internally.
          ignore: [
            "^server-only$",
          ],
        },
      ],
      "import/no-useless-path-segments": "error",
      "import/order": [
        "error",
        {
          alphabetize: {
            caseInsensitive: true,
            order: "asc",
          },
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "object",
          ],
          named: {
            enabled: true,
            export: false,
            import: true,
            types: "types-last",
          },
          "newlines-between": "never",
          pathGroups: [
            {
              group: "external",
              pattern: "react{,/**}",
              position: "before",
            },
          ],
          pathGroupsExcludedImportTypes: [
            "builtin",
            "object",
          ],
        },
      ],
    },
  },
  perfectionistConfigs["recommended-alphabetical"],
  {
    name: "shahr/sorting",
    rules: {
      "perfectionist/sort-imports": "off",
      "perfectionist/sort-named-imports": "off",
    },
  },
  {
    extends: [
      stylistic.configs.customize({
        arrowParens: true,
        quoteProps: "as-needed",
        quotes: "double",
        semi: true,
      }),
    ],
    name: "shahr/format",
    rules: {
      "@stylistic/array-bracket-newline": [
        "error",
        {
          minItems: 1,
          multiline: true,
        },
      ],
      "@stylistic/array-element-newline": [
        "error",
        {
          minItems: 1,
          multiline: true,
        },
      ],
      "@stylistic/brace-style": [
        "error",
        "stroustrup",
        {
          allowSingleLine: false,
        },
      ],
      "@stylistic/curly-newline": [
        "error",
        {
          minElements: 1,
          multiline: true,
        },
      ],
      "@stylistic/jsx-closing-bracket-location": [
        "error",
        "line-aligned",
      ],
      "@stylistic/jsx-closing-tag-location": [
        "error",
        "line-aligned",
      ],
      "@stylistic/jsx-curly-brace-presence": [
        "error",
        {
          children: "always",
          propElementValues: "always",
          props: "always",
        },
      ],
      "@stylistic/jsx-curly-newline": [
        "error",
        {
          multiline: "require",
          singleline: "forbid",
        },
      ],
      "@stylistic/newline-per-chained-call": [
        "error",
        {
          ignoreChainWithDepth: 2,
        },
      ],
      "@stylistic/object-curly-newline": [
        "error",
        {
          minProperties: 1,
          multiline: true,
        },
      ],
      "@stylistic/object-property-newline": [
        "error",
        {
          allowAllPropertiesOnSameLine: false,
        },
      ],
      "@stylistic/wrap-iife": [
        "error",
        "inside",
      ],
    },
  },
  globalIgnores([
    "**/*.d.ts",
  ]),
]);
