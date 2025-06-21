/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode : 'class' ,
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors:{
        // General / Page-level colors
        'page-bg': 'var(--color-page-bg)',
        'text-primary': 'var(--color-text-primary)',
        'accent': 'var(--color-accent)',
        'border-color': 'var(--color-border)', 
        // Specific to Skills Card
        'skill-card-bg': 'var(--color-skill-card-bg)',
        'skill-card-border': 'var(--color-skill-card-border)',
        'skill-card-heading': 'var(--color-skill-card-heading)',
        'skill-tag-bg': 'var(--color-skill-tag-bg)',
        'skill-tag-text': 'var(--color-skill-tag-text)',
        // Specific to Contact Card
        'contact-card-bg': 'var(--color-contact-card-bg)',
        'contact-card-heading': 'var(--color-contact-card-text-heading)',
        'contact-icon-bg': 'var(--color-contact-icon-bg)',
        'contact-detail-label': 'var(--color-contact-detail-label)',
        'contact-detail-text': 'var(--color-contact-detail-text)',
        'contact-card-border': 'var(--color-contact-card-border)',
        // Specific to Experience
        'experience-heading': 'var(--color-experience-heading)',
        'experience-item-text': 'var(--color-experience-item-text)',
        'experience-item-subtext': 'var(--color-experience-item-subtext)',
        'experience-item-hover-bg': 'var(--color-experience-item-hover-bg)',
        // Specific to Hero Section
        'hero-heading': 'var(--color-hero-heading)',
        'hero-text': 'var(--color-hero-text)',
        'btn-primary-bg': 'var(--color-button-primary-bg-light)',
        'btn-primary-text': 'var(--color-button-primary-text-light)',
        'btn-primary-border': 'var(--color-button-primary-border-light)',
        'btn-secondary-bg': 'var(--color-button-secondary-bg-light)',
        'btn-secondary-text': 'var(--color-button-secondary-text-light)',
        'btn-secondary-border': 'var(--color-button-secondary-border-light)',
        // Specific to Projects
        'projects-heading': 'var(--color-projects-heading)',
        'project-card-bg': 'var(--color-project-card-bg)',
        'project-card-image-bg': 'var(--color-project-card-image-bg)',
        'project-card-title': 'var(--color-project-card-title)',
        'project-card-description': 'var(--color-project-card-description)',
        // Specific to Blogs
        'blogs-heading': 'var(--color-blogs-heading)',
        'blog-button-bg': 'var(--color-blog-button-bg)',
        'blog-button-text': 'var(--color-blog-button-text)',
        'blog-button-border': 'var(--color-blog-button-border)',
        'blog-button-hover-bg': 'var(--color-blog-button-hover-bg)',
        'blog-card-bg': 'var(--color-blog-card-bg)',
        'blog-card-heading': 'var(--color-blog-card-heading)',
        'blog-hr-border': 'var(--color-blog-hr-border)',
        'blog-description-text': 'var(--color-blog-description-text)',
      },
    },
  },
  plugins: [],
}

