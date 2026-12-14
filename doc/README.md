# Documentation

> Documentation technique et produit du **Matching Boilerplate**, base de départ pour des sites de mise en relation.

**Version documentée :** `0.1.0`  
**Dernière mise à jour :** 14 décembre 2026

## Documents

| Document | Contenu |
| --- | --- |
| [Architecture](./architecture.md) | Stack, organisation du code, flux applicatifs, décisions techniques |
| [Modèle de données](./data-model.md) | Collections MongoDB, schémas Mongoose, relations |
| [API](./api.md) | Routes HTTP, Server Actions, formats et erreurs |
| [Sécurité & vie privée](./security.md) | Authentification, autorisations, risques connus |
| [Développement](./development.md) | Installation, scripts, conventions, déploiement |
| [Feuille de route](./roadmap.md) | Priorités et prochaines versions |
| [Changelog](../CHANGELOG.md) | Historique des changements |

## Le boilerplate en bref

Le boilerplate fournit une base complète pour un site de matching : des **clients** publient des **offres**, des **prestataires** présentent un profil public (compétences, tarif, bio, liens), et les deux parties entrent en contact directement.

La marque et le vocabulaire sont centralisés dans `src/lib/site-config.ts`.

### Fiche d'identité

| Élément | Valeur |
| --- | --- |
| Nom | Matching Boilerplate |
| Site | <https://example.com> |
| Dépôt | Votre dépôt Git |
| Version | `0.1.0` |
| Langue | Anglais (UI) / Français (documentation) |
| Licence | GNU AGPL |
| Stack | Next.js 16, React 19, TypeScript, MongoDB, NextAuth v5 |

## Structure du dépôt

```text
matching-boilerplate/
├── doc/                  # Documentation
├── public/               # Assets statiques
├── src/
│   ├── app/              # Routes/pages/API (App Router)
│   ├── components/       # Composants UI et métier
│   └── lib/              # Auth, DB, modèles, validations, helpers, config
├── proxy.ts              # Proxy Auth.js (Next.js 16)
└── package.json
```

## Conventions de documentation

- Le français est utilisé pour la documentation produit.
- Le code, les routes et les noms de champs restent en anglais.
- Les écarts entre le code actuel et l'état cible sont signalés explicitement.
