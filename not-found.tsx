@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";
@import "tw-animate-css";
@plugin "@tailwindcss/typography";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));

  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-card-border: hsl(var(--card-border));

  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-popover-border: hsl(var(--popover-border));

  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-primary-border: var(--primary-border);

  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-secondary-border: var(--secondary-border);

  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-muted-border: var(--muted-border);

  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-accent-border: var(--accent-border);

  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-destructive-border: var(--destructive-border);

  --color-sidebar: hsl(var(--sidebar));
  --color-sidebar-foreground: hsl(var(--sidebar-foreground));
  --color-sidebar-border: hsl(var(--sidebar-border));
  --color-sidebar-primary: hsl(var(--sidebar-primary));
  --color-sidebar-primary-foreground: hsl(var(--sidebar-primary-foreground));
  --color-sidebar-accent: hsl(var(--sidebar-accent));
  --color-sidebar-accent-foreground: hsl(var(--sidebar-accent-foreground));
  --color-sidebar-ring: hsl(var(--sidebar-ring));

  --font-sans: 'DM Sans', sans-serif;
  --font-display: 'Outfit', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

:root {
  --background: 222 47% 11%;
  --foreground: 210 40% 98%;
  
  --card: 222 47% 11%;
  --card-foreground: 210 40% 98%;
  --card-border: 217 33% 17%;
  
  --popover: 222 47% 11%;
  --popover-foreground: 210 40% 98%;
  --popover-border: 217 33% 17%;
  
  --primary: 217 91% 60%;
  --primary-foreground: 222 47% 11%;
  --primary-border: 217 91% 60%;
  
  --secondary: 217 33% 17%;
  --secondary-foreground: 210 40% 98%;
  --secondary-border: 217 33% 17%;
  
  --muted: 217 33% 17%;
  --muted-foreground: 215 20.2% 65.1%;
  --muted-border: 217 33% 17%;
  
  --accent: 217 33% 17%;
  --accent-foreground: 210 40% 98%;
  --accent-border: 217 33% 17%;
  
  --destructive: 0 84% 60%;
  --destructive-foreground: 210 40% 98%;
  --destructive-border: 0 84% 60%;
  
  --border: 217 33% 17%;
  --input: 217 33% 17%;
  --ring: 224 76% 48%;
  
  --sidebar: 224 71% 4%;
  --sidebar-foreground: 213 31% 91%;
  --sidebar-border: 217 33% 17%;
  --sidebar-primary: 224 76% 48%;
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-accent: 217 33% 17%;
  --sidebar-accent-foreground: 213 31% 91%;
  --sidebar-ring: 217 91% 60%;

  --radius: 0.75rem;
}

.dark {
  --background: 224 71% 4%;
  --foreground: 213 31% 91%;
  
  --card: 222 47% 8%;
  --card-foreground: 213 31% 91%;
  --card-border: 216 34% 17%;
  
  --popover: 222 47% 8%;
  --popover-foreground: 213 31% 91%;
  --popover-border: 216 34% 17%;
  
  --primary: 217 91% 60%;
  --primary-foreground: 0 0% 100%;
  --primary-border: 217 91% 60%;
  
  --secondary: 216 34% 17%;
  --secondary-foreground: 213 31% 91%;
  --secondary-border: 216 34% 17%;
  
  --muted: 216 34% 17%;
  --muted-foreground: 215.4 16.3% 56.9%;
  --muted-border: 216 34% 17%;
  
  --accent: 216 34% 17%;
  --accent-foreground: 213 31% 91%;
  --accent-border: 216 34% 17%;
  
  --destructive: 0 84% 60%;
  --destructive-foreground: 210 40% 98%;
  --destructive-border: 0 84% 60%;
  
  --border: 216 34% 17%;
  --input: 216 34% 17%;
  --ring: 217 91% 60%;
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply font-sans antialiased bg-background text-foreground;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
    @apply tracking-tight;
  }
}
