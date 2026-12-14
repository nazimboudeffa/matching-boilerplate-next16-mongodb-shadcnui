# Changelog

Tous les changements notables du Matching Boilerplate sont documentés dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [Non publié]

### Ajouté

- Configuration centralisée du site dans `src/lib/site-config.ts` (nom, domaine, description, couleurs, vocabulaire, devise, logo, langue).
- Documentation « créer un nouveau site depuis le boilerplate » dans `README.md`.

### Modifié

- Tous les textes de marque, métadonnées, OpenGraph et pages À propos / Documentation utilisent désormais la configuration centrale.
- Package renommé en `matching-boilerplate`.
- Témoignages et pages légales remplacés par des placeholders neutres.
- Les bios et descriptions sont affichées en texte simple ; dépendance `react-markdown` supprimée.
- Documentation technique et `CHANGELOG.md` généricisés.

## [0.1.0] - 2026-01-09

Version initiale, dérivée d'une application de mise en relation existante.

### Inclus

- Authentification sans mot de passe par lien magique e-mail (NextAuth v5 + MongoDB Adapter + Nodemailer).
- Publication d'offres (titre, type, entreprise, lieu, compétences, salaire, devise, description, lien de candidature, pourcentage, statut).
- Liste publique des offres avec filtres (titre, type, entreprise, lieu) et pagination.
- Page détail d'une offre.
- Profils publics (pseudo, nom, bio, compétences, tarif journalier, site web, avatar).
- Tableau de bord : gestion de ses offres et de son profil.
- Vérification de disponibilité du pseudo.
- Interface responsive avec Tailwind CSS, shadcn/ui et Sonner.
- Pages légales (CGU, politique de confidentialité) et page À propos.
