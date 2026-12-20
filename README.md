# Backoffice Design System

Design system React pour interfaces de backoffice (écrans denses : listes, détail, formulaires), conçu pour être utilisé aussi bien par des humains que par des agents IA.

- **Humains** : Storybook, pour parcourir les composants, changer de thème et de densité, vérifier l'accessibilité.
- **Agents IA** : [AGENTS.md](AGENTS.md), [registry.json](registry.json) et les contrats `*.contract.json`. Ils n'ont pas besoin de Storybook.

## Prérequis

- Node.js 22 ou plus
- pnpm 12 (version fixée dans `package.json` via `packageManager`)

Si pnpm n'est pas installé, voir <https://pnpm.io/installation>. Avec Corepack, `corepack enable` active la version indiquée par `packageManager` (non vérifié sur ce dépôt : le développement initial a utilisé `mise`).

## Lancer Storybook en local

Installer les dépendances (une seule fois, puis après chaque changement de `package.json`) :

```powershell
pnpm install
```

Construire les tokens, dont Storybook lit les variables CSS :

```powershell
pnpm --filter @backoffice-ds/tokens build
```

Démarrer Storybook :

```powershell
pnpm storybook
```

Ouvrir <http://localhost:6006>.

Dans la barre d'outils de Storybook :

- **Theme** : clair ou sombre (`data-theme` sur `<html>`).
- **Density** : compact, default ou comfortable (`data-density` sur `<html>`).

### Rechargement des tokens pendant le développement

Les stories se rechargent à chaud quand vous modifiez un composant. Pour que les changements de tokens (`packages/tokens/src`) soient aussi pris en compte, lancez dans un second terminal :

```powershell
pnpm --filter @backoffice-ds/tokens dev
```

### Build statique

```powershell
pnpm --filter @backoffice-ds/storybook build
```

Le résultat est dans `apps/storybook/storybook-static`.

## Autres commandes

```powershell
pnpm build         # tokens, ui, storybook
pnpm test          # tests unitaires, accessibilité, contrats
pnpm typecheck
pnpm lint          # eslint + stylelint (interdit les valeurs brutes dans le CSS des composants)
pnpm registry      # régénère registry.json et llms.txt
```

## Structure

```
packages/tokens    tokens DTCG -> variables CSS + tokens.json
packages/ui        composants (contrat, exemples, tests, stories)
apps/storybook     atelier pour les humains
scripts/           génération du registre
```

## Ajouter un composant

Voir la checklist dans [AGENTS.md](AGENTS.md#contributing-a-component-checklist). Après chaque changement de tokens ou de contrat, lancez `pnpm registry`, la CI échoue si `registry.json` est périmé.
