tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Inter"', '"Helvetica Neue"', 'sans-serif'],
            },
            colors: {
                chrome: {
                    bg: '#F4F5F7',        // Kühles Hellgrau
                    surface: '#FFFFFF',   // Reines Weiß
                    silver: '#E5E7EB',    // Feine Metall-Linie
                    muted: '#86868B',     // Dezentes Apple-Grau
                    ink: '#1D1D1F',       // Tiefes Anthrazit
                    accent: '#2C2C2E'     // Dunkles Graphit
                }
            }
        }
    }
};
