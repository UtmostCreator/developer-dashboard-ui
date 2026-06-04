declare const _default: {
    darkMode: "class";
    content: string[];
    theme: {
        extend: {
            colors: {
                'secondary-container': string;
                'on-tertiary-container': string;
                outline: string;
                'primary-fixed-dim': string;
                'primary-container': string;
                'inverse-on-surface': string;
                'surface-dim': string;
                'on-primary-container': string;
                'on-secondary-fixed': string;
                'on-background': string;
                'on-tertiary-fixed': string;
                background: string;
                error: string;
                'surface-container-highest': string;
                surface: string;
                'surface-bright': string;
                'error-container': string;
                tertiary: string;
                'on-surface-variant': string;
                'on-surface': string;
                'on-primary-fixed-variant': string;
                'inverse-surface': string;
                'on-secondary': string;
                'on-secondary-fixed-variant': string;
                'inverse-primary': string;
                'on-tertiary-fixed-variant': string;
                'outline-variant': string;
                'primary-fixed': string;
                'surface-container-lowest': string;
                'secondary-fixed': string;
                'on-primary-fixed': string;
                'secondary-fixed-dim': string;
                'surface-tint': string;
                'on-error-container': string;
                'surface-variant': string;
                secondary: string;
                'on-error': string;
                'surface-container-low': string;
                primary: string;
                'surface-container-high': string;
                'tertiary-container': string;
                'surface-container': string;
                'on-tertiary': string;
                'on-primary': string;
                'on-secondary-container': string;
                'tertiary-fixed-dim': string;
                'tertiary-fixed': string;
            };
            borderRadius: {
                DEFAULT: string;
                lg: string;
                xl: string;
                full: string;
            };
            spacing: {
                gutter: string;
                xs: string;
                md: string;
                lg: string;
                sm: string;
                'margin-mobile': string;
                xl: string;
                'margin-desktop': string;
                base: string;
            };
            fontFamily: {
                display: [string, string];
                'label-sm': [string, string];
                'body-md': [string, string];
                'headline-md': [string, string];
                'body-lg': [string, string];
                'headline-lg': [string, string];
            };
            fontSize: {
                'label-sm': [string, {
                    lineHeight: string;
                }];
                'body-md': [string, {
                    lineHeight: string;
                }];
                'headline-md': [string, {
                    lineHeight: string;
                }];
                'headline-lg': [string, {
                    lineHeight: string;
                }];
            };
        };
    };
    plugins: {
        handler: import("tailwindcss/types/config").PluginCreator;
        config?: Partial<import("tailwindcss/types/config").Config>;
    }[];
};
export default _default;
