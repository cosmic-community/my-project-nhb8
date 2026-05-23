# Photo Enhancement Studio

![App Preview](https://imgix.cosmicjs.com/4061db80-56f4-11f1-97f1-6d8ebd88a07e-autopilot-photo-1519741497674-611481863552-1779574247728.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A professional photo enhancement showcase platform built with Next.js 16 and Cosmic CMS. Display AI-enhanced photo submissions with before/after comparisons and enhancement preset details.

## Features

- 🖼️ Beautiful photo gallery with before/after comparisons
- 🎨 Enhancement presets showcase
- 📊 Submission status tracking
- 🔍 Detailed individual pages for photos and presets
- 📱 Fully responsive design
- ⚡ Server-side rendering with Next.js 16
- 🎯 TypeScript with strict typing

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a1225a8f2c683f5f2b2f4a3&clone_repository=6a122687f2c683f5f2b2f4cc)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Sharpen the image naturally with crisp fine detail and no edge ringing or artificial outlines, keep poses same. exposure by recovering highlights and lifting shadows for balanced dynamic range, apply accurate natural colour with neutral white balance and realistic skin tones, remove all noise, JPEG/compression artefacts, haloing, banding, and over-sharpening artefacts, enhance micro-contrast and texture in a realistic way, make the photo appear super detailed, clean, and natural as if taken with a modern medium format camera, ensure a realistic and documentary-like look—not stylised, painted, or CGI—while strictly preserving the original posture framing and identity of all subjects."

### Code Generation Prompt

> Build a Next.js application for a website called "My Project". The content is managed in Cosmic CMS with the following object types: enhancement-presets, photo-submissions. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic CMS** - Content management
- **Bun** - Package manager

## Getting Started

### Prerequisites

- Bun installed
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all photo submissions
const { objects } = await cosmic.objects
  .find({ type: 'photo-submissions' })
  .depth(1)

// Fetch enhancement presets
const { objects } = await cosmic.objects
  .find({ type: 'enhancement-presets' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with two Cosmic object types:
- **Enhancement Presets**: Style configurations for photo enhancement
- **Photo Submissions**: User-submitted photos with before/after states

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set the required environment variables in your hosting platform's dashboard.

<!-- README_END -->