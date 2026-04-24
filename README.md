# Quick Mix Pro

Welcome to the **Quick Mix Pro** web application! This project is a modern, high-performance, and visually engaging single-page application built using the latest web development tooling. It is specifically designed to provide a rich user experience utilizing advanced animations, 3D graphics, robust form handling, and comprehensive data visualization.

---
<div align="center">
  <a href="https://quickmixpro.vercel.app">
    <img src="public/assets/img/image.png" alt="Quick Mix Pro" width="80%" />
  </a>

  <br />
  
  <h3><strong><a href="https://quickmixpro.vercel.app">🌐 Live Demo: quickmixpro.vercel.app</a></strong></h3>
</div>

## 🚀 Features & Capabilities

- **Interactive 3D Graphics**: Integrated with `three.js`, `@react-three/fiber`, and `@react-three/drei` for rendering custom 3D shaders and models directly within the browser.
- **Advanced Animations**: Powered by `gsap` (GreenSock) and `tailwindcss-animate` for smooth, performant, and complex UI animations.
- **Robust UI Components**: Built on top of `shadcn/ui` and `@radix-ui`, offering over 40 fully accessible, deeply customizable, and unstyled base components (like Data Tables, Modals, Forms, and Dropdowns).
- **Data Visualization**: Leverages `recharts` for composing responsive and interactive charts.
- **Form Management & Validation**: Uses `react-hook-form` paired with `zod` schema validation to ensure bulletproof data entry and state management.
- **Modern Routing**: Utilizes `react-router` for client-side navigation.
- **Theming & Styling**: Employs `Tailwind CSS v3.4.19` combined with `next-themes` to support rapid UI styling, responsive design, and seamless Dark/Light mode switching.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 19 + TypeScript
- **Bundler**: Vite (Fast HMR and optimized builds)
- **Styling**: Tailwind CSS, `clsx`, `tailwind-merge`
- **UI Primitives**: Radix UI
- **Icons**: `lucide-react`, `react-icons`
- **Animation & 3D**: GSAP, Three.js, React Three Fiber
- **Environment**: Node.js 20+

---

## 📂 Project Structure

```text
app/
├── public/                 # Static assets (images, models, etc.)
├── src/
│   ├── components/         # Reusable UI Components (radix/shadcn based)
│   ├── hooks/              # Custom React hooks
│   ├── sections/           # Page sections & macro-layouts for modularity
│   ├── types/              # TypeScript interfaces and global definitions
│   ├── App.tsx             # Root React component
│   ├── App.css             # Component-specific styles
│   ├── index.css           # Global layout & Tailwind directives
│   └── main.tsx            # Entry point for the Vite bundler
├── index.html              # Base HTML template
├── tailwind.config.js      # Tailwind CSS theme configuration & plugins
├── vite.config.ts          # Build optimization & dev server settings
├── eslint.config.js        # Strict linting rules configuration
└── postcss.config.js       # PostCSS plugins setup (Autoprefixer, etc.)
```

---

## 📦 Component Library

We have successfully bootstrapped a vast array of components into `src/components/`, including but not limited to:
- **Layout & Navigation**: Navigation Menu, Sidebar, Breadcrumb, Tabs, Menubar, Scroll Area, Resizable panels.
- **Inputs & Forms**: Checkbox, Input (OTP, Group), Label, Radio Group, Select, Slider, Switch, Textarea, Form wrappers.
- **Feedback & Overlay**: Alert, Alert Dialog, Dialog (Modal), Drawer, Hover Card, Popover, Sheet, Sonner (Toasts), Tooltip, Skeleton, Spinner, Progress.
- **Data Display**: Table, Card, Carousel, Chart, Accordion, Avatar, Badge, Collapsible, Empty states.

### Example: Using Components

```tsx
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const formSchema = z.object({
  mixName: z.string().min(2, "Mix name must be at least 2 characters."),
})

export default function MixDesigner() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { mixName: "" },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>Create New Mix</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="mixName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mix Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. C30/37" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Save Mix</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
```

---

## 🚦 Getting Started

### Prerequisites

Ensure you have **Node.js version 20** (or higher) and a package manager like `npm` installed.

### Installation

1. Clone the repository and navigate to the `app` directory.
2. Install the necessary dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the local development server with Hot Module Replacement (HMR).
```bash
npm run dev
```
Open your browser and navigate to the address shown in your terminal (usually `http://localhost:5173`).

### Building for Production

To create a strongly typed, optimized production build:
```bash
npm run build
```
This command runs the TypeScript compiler (`tsc -b`) and Vite's build process, outputting static files to the `dist` directory.

### Code Quality & Linting

We enforce strict coding standards using ESLint. To check the codebase for errors:
```bash
npm run lint
```

### Previewing the Build

To test the production build locally before deploying:
```bash
npm run preview
```

---

## 🎨 Styling & Theming

The project's styling is centrally managed via `tailwind.config.js` and `src/index.css`. We utilize CSS variables for dynamic theming (Dark/Light modes). Components from `shadcn/ui` inherently read from these variables, ensuring a unified UI language across everything from buttons to complex charts and 3D overlays.
