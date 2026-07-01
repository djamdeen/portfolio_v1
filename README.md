# Portfolio de Djamal ALIDOU MADOUGOU

Portfolio personnel de Djamal ALIDOU MADOUGOU, alias djamdeen. Le site presente son profil, ses projets, ses competences, sa formation, ses centres d'interet et ses liens de contact.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion

## Demarrage local

```bash
npm install
npm run dev
```

Le site est disponible par defaut sur [http://localhost:3000](http://localhost:3000).

## Verification avant de pousser

```bash
npm run typecheck
npm run build
```

## Deploiement Vercel

1. Pousser ce projet sur GitHub.
2. Importer le depot dans Vercel.
3. Framework preset : Next.js.
4. Build command : `npm run build`.
5. Output directory : laisser vide, Vercel detecte Next.js automatiquement.

Variable optionnelle :

```txt
NEXT_PUBLIC_SITE_URL=https://votre-domaine.vercel.app
```

Elle permet de generer les URLs absolues correctes dans `robots.txt`, `sitemap.xml` et les metadonnees sociales.

## CV

Le CV public utilise par le bouton `CV` est stocke dans :

```txt
public/CV_DJAMAL_ALIDOU_MADOUGOU.pdf
```
