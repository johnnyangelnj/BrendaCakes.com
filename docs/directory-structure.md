# BrendaCakes.com Directory Structure

**Last Updated:** April 11, 2026

## Overview

This document outlines the organization of the BrendaCakes.com project directory.

## Directory Layout

```
BrendaCakes.com/
├── README.md
├── archive/
│   └── BrendaCakes-Project.zip
├── assets/
│   └── logos/
│       ├── brendacakes-favicon-32-32x32.png
│       ├── brendacakes-favicon-32.png
│       ├── brendacakes-logo-128.png
│       ├── brendacakes-logo-256.png
│       ├── brendacakes-logo-512.png
│       ├── brendacakes-logo.svg
│       ├── brendacakes_proper_chef_unicorn_logo.svg
│       └── brendacakes_simple_unicorn_apron.svg
├── docs/
│   ├── brand-guide.md
│   ├── brendacakes_architecture.docx
│   ├── directory-structure.md
│   └── project-notes.md
├── granola/
│   ├── logos/
│   │   ├── granola-logo-512.png
│   │   └── granola-logo.svg
│   └── web/
│       └── logo-display.html
└── web/
    ├── brendacakes-logo-showcase.html
    ├── index.html
    ├── logo-display.html
    └── style-guide.html
```

## Directory Descriptions

### `/assets/`
Contains all project assets including logos, images, and other media files.

- **`/assets/logos/`** - All BrendaCakes logo files in various formats and sizes
  - SVG files for scalable vector graphics
  - PNG files in multiple resolutions (32px, 128px, 256px, 512px)
  - Favicon files
  - Specialty logos (chef unicorn, simple unicorn apron)

### `/web/`
Contains all HTML files and web-related content for the main BrendaCakes website.

- **`index.html`** - Main landing page
- **`logo-display.html`** - Logo showcase page
- **`style-guide.html`** - Brand style guide page
- **`brendacakes-logo-showcase.html`** - Additional logo display page

### `/docs/`
Documentation and project planning materials.

- **`brand-guide.md`** - Brand identity guidelines
- **`project-notes.md`** - Development notes and planning
- **`brendacakes_architecture.docx`** - Technical architecture documentation
- **`directory-structure.md`** - This file

### `/granola/`
Sub-brand resources for the Granola product line.

- **`/granola/logos/`** - Granola-specific logo files
- **`/granola/web/`** - Granola-specific web pages

### `/archive/`
Archive of previous project versions and backup files.

- **`BrendaCakes-Project.zip`** - Archived project snapshot

## File Naming Conventions

- Logo files use lowercase with hyphens: `brendacakes-logo-512.png`
- SVG files may use underscores for descriptive names: `brendacakes_proper_chef_unicorn_logo.svg`
- Documentation uses kebab-case: `brand-guide.md`
- Web files use kebab-case: `logo-display.html`

## Notes

- All logos are centralized in `/assets/logos/` for easy access and maintenance
- Granola sub-brand maintains its own directory structure for clear separation
- Archive directory preserves historical project states
