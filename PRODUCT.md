# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are potential clients, collaborators, and recruiters evaluating Gian Franco Peralta Bravo as a web developer.

They arrive needing a quick read on Gian's experience, the kinds of solutions he builds, proof from client and personal projects, the technologies he uses, and a direct way to contact him.

## Product Purpose

This is Gian's Spanish-language personal portfolio. It presents his profile as a web developer with more than 3 years of experience creating custom solutions for clients.

Success means visitors can understand his capabilities, inspect representative work, visit live projects or source repositories where available, download his CV, and send a contact message.

## Positioning

The portfolio positions Gian as a practical web developer who can ship custom client solutions and full-stack personal projects across modern JavaScript ecosystems.

The site should preserve the direct personal identity around "Gian Franco Peralta Bravo" and the central promise currently expressed in the hero: "Si puedes imaginarlo, puedes programarlo."

## Operating Context

The public site is a single-page portfolio with anchored sections for hero/profile, satisfied clients, personal projects, technologies, and contact.

The contact workflow submits a form to an external contact API and uses Cloudflare Turnstile for human verification.

Project evidence currently includes Avax, Izaeda, Monarca, RPJ Group, and Door & Door. The unified body of delivered work is presented under "Clientes satisfechos" rather than separated into client and personal categories.

## Capabilities and Constraints

The codebase is an Astro static web project using Tailwind CSS through Vite, React integration, Poppins font loading, and Wrangler/Cloudflare-oriented deployment configuration.

The public portfolio now uses "Proyecto" as the unified label for delivered work. Any older distinction between personal projects and clients is no longer part of the presentation model.

The "Tecnologia" term refers to a stack label associated with a project when used in the product model. It should not be confused with the standalone technologies section.

Current repo evidence supports Cloudflare/Wrangler deployment. `CONTEXT.md` also mentions S3/CloudFront, but that appears stale or at least unconfirmed against the current config.

## Brand Commitments

The product language is Spanish.

The site identity is personal and named: Gian Franco Peralta Bravo. Existing social proof, avatar, CV download, GitHub, and LinkedIn links are product facts unless the owner changes them.

No testimonials, customer claims beyond the existing client/project descriptions, metrics, certifications, or hiring claims should be invented without source material.

## Evidence on Hand

Existing content and assets are in:

- `src/components/Hero.astro`
- `src/components/Customers.astro`
- `src/components/PersonalProjects.astro`
- `src/components/Techs.astro`
- `src/components/Contact.astro`
- `src/assets/avatar.png`
- `src/assets/customers/`
- `src/assets/projects/`
- `public/tech-logos/`

`README.md` is still the default Astro starter README and should not be treated as product truth.

## Product Principles

Make credibility fast to assess: lead with identity, capability, proof, and clear contact paths.

Preserve truthful evidence: use real projects, real client work, real links, and real assets rather than generic claims.

Keep the portfolio easy to scan: sections should make the visitor's evaluation path obvious.

Respect the Spanish-speaking audience and keep terminology consistent with the product language already documented.

Treat contact as a production workflow: validation, bot protection, loading, success, and error states matter.

## Accessibility & Inclusion

No product-specific accessibility standard has been confirmed. Future UI work should at minimum preserve semantic HTML, keyboard access, readable contrast, useful alt text, visible focus states, and robust form feedback.
