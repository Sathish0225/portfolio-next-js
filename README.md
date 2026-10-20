# Sathishkumar Ranganathan Portfolio

A modern, responsive portfolio website built with Next.js 15, Tailwind CSS, and Framer Motion featuring a stunning dark mode with animated stars background.

![Portfolio Preview](./public/images/og-image.jpg)

Live Website: [https://skportfolio.dev](https://www.skportfolio.dev/)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Adding Blog Posts & Projects](#adding-blog-posts--projects)
- [Customization](#customization)
- [Deployment](#deployment)

## Overview

This portfolio website showcases my projects, experience, and skills with a focus on modern web development and innovative UI/UX. The site features smooth animations, a unique dark mode experience with Three.js stars animation, and a responsive design that works across all devices.

## Features

- **Modern UI/UX**: Clean, minimal design with custom animations
- **Responsive**: Fully responsive across mobile, tablet, and desktop
- **Dark/Light Mode**: Toggle between themes with a beautiful starry background in dark mode
- **Command Palette (⌘K)**: Keyboard-driven navigation inspired by power user tools
- **Interactive Components**:
  - Floating glassmorphic navbar
  - Animated project cards
  - Timeline-based experience section
  - Achievement showcase
  - Testimonials/recommendations
- **Performance Optimized**: Fast load times and smooth animations
- **Accessibility**: ARIA-compliant components and keyboard navigation
- **SEO Friendly**: Proper metadata and semantic HTML

## Technologies

- **Framework**: Next.js 15 (App Router)
- **Content**: Markdown files with frontmatter (gray-matter)
- **Styling**: Tailwind CSS v4
- **Animations**:
  - Framer Motion
  - Three.js (for starry background)
- **UI Components**: shadcn/ui
- **State Management**: React Hooks
- **Icons**: Lucide React
- **Fonts**: Inter (variable) and custom fonts

## Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```bash
├── app/                       # Next.js app directory
│   ├── (routes)/              # Page routes
│   │   ├── about/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── experience/
│   │   └── projects/
│   ├── globals.css            # Global styles
│   └── layout.tsx             # Root layout
├── components/                # React components
│   ├── home/                  # Homepage components
│   ├── layout/                # Layout components (navbar, footer)
│   ├── projects/              # Project related components
│   ├── shared/                # Shared components
│   ├── ui/                    # UI components (shadcn)
│   ├── 3d-card.tsx           # 3D hover effect card
│   ├── black-hole-video.tsx   # Black hole video component
│   └── star-background.tsx    # Star background component
├── content/                   # Markdown content (no code changes needed)
│   ├── blogs/                 # One .md file per blog post
│   └── projects/              # One .md file per project
├── data/                      # Static data files
│   ├── blogs.ts               # Blog type
│   ├── projects.ts            # Project type and categories
│   ├── experience.ts          # Experience data
│   ├── skills.ts              # Skills data
│   └── social.ts              # Social links data
├── lib/                       # Utility functions
│   ├── content.ts             # Loads Markdown from content/
│   └── utils.ts               # Helper functions
├── public/                    # Static assets
│   ├── fonts/                 # Custom fonts
│   ├── images/                # Images
│   └── blackhole.webm         # Black hole video for dark mode
└── package.json               # Project dependencies
```

## Adding Blog Posts & Projects

Blog posts and projects are plain Markdown files — you never need to touch the code to publish one.

1. Copy `content/blogs/_template.md` (or `content/projects/_template.md`).
2. Rename it to the URL slug you want, e.g. `content/blogs/my-new-post.md` → `/blog/my-new-post`.
3. Fill in the frontmatter (title, date, tags, image…) and write the body in Markdown.
4. Put images in `public/images/blogs/` or `public/images/projects/<project>/`.
5. Commit and push. Vercel rebuilds and the new page appears.

You can do all of this from the GitHub website too: open the `content/` folder, choose **Add file → Create new file**, paste the template, and commit.

- Newest `date` shows first; add `order: 1` to pin an item to the top.
- `featured: true` puts a project on the home page.
- `published: false` hides a post or project without deleting it.
- Files starting with `_` are ignored.

## Customization

### Personal Information

Edit the following files to update with your information:

- `data/experience.ts`: Add your work and research experience
- `data/skills.ts`: Update your technical skills
- `data/social.ts`: Update your social media links

### Styling

The site uses Tailwind CSS for styling. You can customize:

1. **Colors**: Edit the theme colors in `globals.css` or `tailwind.config.mjs`
2. **Fonts**: Replace fonts in the `/public/fonts` directory and update references in `app/layout.tsx`
3. **Components**: Modify shadcn components in the `components/ui` directory

### Assets

Replace the following assets with your own:

- `/public/images/profile.jpg`: Your profile picture
- `/public/images/projects/`: Project images
- `/public/resume.pdf`: Your resume
- `/public/favicon.ico`: Site favicon

## Deployment

This portfolio is optimized for deployment on [Vercel](https://vercel.com), but can be deployed to any platform that supports Next.js.

### Deploying to Vercel

1. Push your code to a GitHub repository
2. Import the repository in Vercel
3. Set any required environment variables
4. Deploy!

Vercel will automatically detect that it's a Next.js project and configure the build settings accordingly.

### Deploying Elsewhere

For other platforms, refer to the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

---

© 2026 Sathishkumar Ranganathan. All Rights Reserved.
