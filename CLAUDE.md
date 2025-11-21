# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start the development server (http://localhost:3000)
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Project Architecture

This is a Next.js 16 application using the App Router architecture with TypeScript and React 19.

### Key Technologies & Libraries
- **Next.js 16** with App Router (app/ directory structure)
- **TypeScript** with strict configuration
- **React 19** with Server Components support
- **Tailwind CSS v4** for styling with PostCSS integration
- **shadcn/ui** component library (configured with New York style)
- **ESLint** with Next.js core web vitals and TypeScript configs

### Project Structure
- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist fonts
  - `page.tsx` - Home page component
  - `globals.css` - Global Tailwind CSS styles
- `lib/` - Shared utilities
  - `utils.ts` - Contains `cn()` utility for Tailwind class merging
- `components.json` - shadcn/ui configuration with path aliases

### Path Aliases
- `@/` maps to the root directory
- Component imports should use `@/components`
- Utilities should use `@/lib/utils`
- UI components should use `@/components/ui`

### Styling Approach
- Uses Tailwind CSS v4 with CSS variables for theming
- shadcn/ui components for consistent design system
- `cn()` utility function combines `clsx` and `tailwind-merge` for conditional classes
- Geist font family (sans and mono) loaded via next/font/google

### TypeScript Configuration
- Strict mode enabled
- Path aliases configured for `@/*` imports
- Supports React JSX transform
- Bundler module resolution for optimal Next.js integration