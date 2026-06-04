import plugin from 'tailwindcss/plugin';
/**
 * Each color resolves to a CSS variable holding an "R G B" triplet, wrapped so
 * Tailwind opacity modifiers (e.g. bg-secondary/5) keep working. The actual
 * values are defined per-theme in src/assets/main.css (.dark vs :root/.light).
 */
var withAlpha = function (variable) { return "rgb(var(".concat(variable, ") / <alpha-value>)"); };
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{vue,ts}'],
    theme: {
        extend: {
            colors: {
                'secondary-container': withAlpha('--color-secondary-container'),
                'on-tertiary-container': withAlpha('--color-on-tertiary-container'),
                outline: withAlpha('--color-outline'),
                'primary-fixed-dim': withAlpha('--color-primary-fixed-dim'),
                'primary-container': withAlpha('--color-primary-container'),
                'inverse-on-surface': withAlpha('--color-inverse-on-surface'),
                'surface-dim': withAlpha('--color-surface-dim'),
                'on-primary-container': withAlpha('--color-on-primary-container'),
                'on-secondary-fixed': withAlpha('--color-on-secondary-fixed'),
                'on-background': withAlpha('--color-on-background'),
                'on-tertiary-fixed': withAlpha('--color-on-tertiary-fixed'),
                background: withAlpha('--color-background'),
                error: withAlpha('--color-error'),
                'surface-container-highest': withAlpha('--color-surface-container-highest'),
                surface: withAlpha('--color-surface'),
                'surface-bright': withAlpha('--color-surface-bright'),
                'error-container': withAlpha('--color-error-container'),
                tertiary: withAlpha('--color-tertiary'),
                'on-surface-variant': withAlpha('--color-on-surface-variant'),
                'on-surface': withAlpha('--color-on-surface'),
                'on-primary-fixed-variant': withAlpha('--color-on-primary-fixed-variant'),
                'inverse-surface': withAlpha('--color-inverse-surface'),
                'on-secondary': withAlpha('--color-on-secondary'),
                'on-secondary-fixed-variant': withAlpha('--color-on-secondary-fixed-variant'),
                'inverse-primary': withAlpha('--color-inverse-primary'),
                'on-tertiary-fixed-variant': withAlpha('--color-on-tertiary-fixed-variant'),
                'outline-variant': withAlpha('--color-outline-variant'),
                'primary-fixed': withAlpha('--color-primary-fixed'),
                'surface-container-lowest': withAlpha('--color-surface-container-lowest'),
                'secondary-fixed': withAlpha('--color-secondary-fixed'),
                'on-primary-fixed': withAlpha('--color-on-primary-fixed'),
                'secondary-fixed-dim': withAlpha('--color-secondary-fixed-dim'),
                'surface-tint': withAlpha('--color-surface-tint'),
                'on-error-container': withAlpha('--color-on-error-container'),
                'surface-variant': withAlpha('--color-surface-variant'),
                secondary: withAlpha('--color-secondary'),
                'on-error': withAlpha('--color-on-error'),
                'surface-container-low': withAlpha('--color-surface-container-low'),
                primary: withAlpha('--color-primary'),
                'surface-container-high': withAlpha('--color-surface-container-high'),
                'tertiary-container': withAlpha('--color-tertiary-container'),
                'surface-container': withAlpha('--color-surface-container'),
                'on-tertiary': withAlpha('--color-on-tertiary'),
                'on-primary': withAlpha('--color-on-primary'),
                'on-secondary-container': withAlpha('--color-on-secondary-container'),
                'tertiary-fixed-dim': withAlpha('--color-tertiary-fixed-dim'),
                'tertiary-fixed': withAlpha('--color-tertiary-fixed'),
            },
            borderRadius: {
                DEFAULT: '0.25rem',
                lg: '8px',
                xl: '12px',
                full: '9999px',
            },
            spacing: {
                gutter: '24px',
                xs: '8px',
                md: '24px',
                lg: '40px',
                sm: '16px',
                'margin-mobile': '16px',
                xl: '64px',
                'margin-desktop': '48px',
                base: '4px',
            },
            fontFamily: {
                display: ['Hanken Grotesk', 'sans-serif'],
                'label-sm': ['JetBrains Mono', 'monospace'],
                'body-md': ['Hanken Grotesk', 'sans-serif'],
                'headline-md': ['Hanken Grotesk', 'sans-serif'],
                'body-lg': ['Hanken Grotesk', 'sans-serif'],
                'headline-lg': ['Hanken Grotesk', 'sans-serif'],
            },
            fontSize: {
                'label-sm': ['0.75rem', { lineHeight: '1rem' }],
                'body-md': ['0.875rem', { lineHeight: '1.25rem' }],
                'headline-md': ['1.25rem', { lineHeight: '1.75rem' }],
                'headline-lg': ['2rem', { lineHeight: '2.5rem' }],
            },
        },
    },
    plugins: [
        // Enables `light:` utilities that apply when <html> has the `light` class,
        // mirroring Tailwind's built-in class-based `dark:` variant.
        plugin(function (_a) {
            var addVariant = _a.addVariant;
            addVariant('light', '.light &');
        }),
    ],
};
