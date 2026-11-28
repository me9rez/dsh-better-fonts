/**
 * dsh-better-fonts — host half.
 *
 * A no-op loader entry: the feature lives in the browser half (`./client`),
 * which dsh-client-modules loads through this package's `dsh.client`
 * declaration. The client injects the bundled @font-face rules and overrides
 * the two font variables the whole web shell derives every text token from:
 *   --dsw-font-family      UI, body, markdown, buttons, sidebar
 *   --ds-font-family-code  code blocks, terminal, JSON tree, diff
 */

/** Host loader entry for the browser implementation exported from `./client`. */
export function apply() {}
