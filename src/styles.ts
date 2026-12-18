import { css } from "lit";

/**
 * Shared theme for all ESP Web Tools dialogs.
 *
 * Light or dark is picked by the dialog's color-scheme. By default it
 * follows the system setting; an embedding page can force one with
 *   --esp-tools-color-scheme: dark;   (or: light)
 * Accent and danger colors can be overridden with:
 *   --esp-tools-primary-color, --esp-tools-on-primary-color,
 *   --esp-tools-danger-color
 */
export const dialogStyles = css`
  :host {
    color-scheme: var(--esp-tools-color-scheme, light dark);

    --ewt-font:
      Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
    --ewt-mono-font:
      ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono",
      monospace;

    /* Palette: light-dark(light value, dark value) */
    --ewt-primary: light-dark(#0a6cd6, #6cb8ff);
    --ewt-on-primary: light-dark(#ffffff, #04223f);
    --ewt-danger: light-dark(#d93025, #ff6b6b);
    --ewt-warning: light-dark(#e8710a, #ffa24d);

    --md-sys-color-primary: var(--esp-tools-primary-color, var(--ewt-primary));
    --md-sys-color-on-primary: var(
      --esp-tools-on-primary-color,
      var(--ewt-on-primary)
    );
    --md-sys-color-primary-container: light-dark(#d6e8ff, #10345a);
    --md-sys-color-on-primary-container: light-dark(#001c3a, #d6e8ff);
    --md-sys-color-secondary-container: light-dark(#e3e8f4, #243049);
    --md-sys-color-on-secondary-container: light-dark(#1a1f2b, #e6eaf2);

    --md-sys-color-surface: light-dark(#f8f9fc, #0b0f17);
    --md-sys-color-surface-container-lowest: light-dark(#ffffff, #080b12);
    --md-sys-color-surface-container-low: light-dark(#f6f8fc, #0f141f);
    --md-sys-color-surface-container: light-dark(#f2f4f9, #121826);
    --md-sys-color-surface-container-high: light-dark(#ffffff, #161d2c);
    --md-sys-color-surface-container-highest: light-dark(#eceff6, #1f2838);
    --md-sys-color-on-surface: light-dark(#1a1f2b, #e6eaf2);
    --md-sys-color-on-surface-variant: light-dark(#5a6375, #9aa4b8);
    --md-sys-color-outline: light-dark(#8a93a6, #5b6780);
    --md-sys-color-outline-variant: light-dark(#dde2ec, #2a3550);
    --md-sys-color-scrim: #000000;
    --md-sys-color-secondary: var(--md-sys-color-primary);
    --md-focus-ring-color: var(--md-sys-color-primary);

    --danger-color: var(--esp-tools-danger-color, var(--ewt-danger));
    --text-color: var(--md-sys-color-on-surface-variant);

    /* Derived tokens used by custom parts of the UI */
    --ewt-border: var(--md-sys-color-outline-variant);
    --ewt-subtle-bg: color-mix(
      in srgb,
      var(--md-sys-color-on-surface) 4%,
      transparent
    );
    --ewt-hover-bg: color-mix(
      in srgb,
      var(--md-sys-color-primary) 10%,
      transparent
    );

    /* Typography */
    --md-ref-typeface-brand: var(--ewt-font);
    --md-ref-typeface-plain: var(--ewt-font);
    --md-sys-typescale-headline-font: var(--ewt-font);
    --md-sys-typescale-title-font: var(--ewt-font);
    --md-sys-typescale-body-font: var(--ewt-font);
    --md-sys-typescale-label-font: var(--ewt-font);

    /* Shape */
    --md-dialog-container-shape: 20px;
    --md-filled-text-field-container-shape: 10px;
    --md-filled-select-text-field-container-shape: 10px;

    text-align: left;
    font-size: 16px;
    font-family: var(--ewt-font);
  }

  a {
    color: var(--md-sys-color-primary);
  }
`;
