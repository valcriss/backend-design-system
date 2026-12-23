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

Démarrer Storybook (les tokens sont compilés automatiquement) :

```powershell
pnpm storybook
```

Ouvrir <http://localhost:6006>.

Si le port 6006 est déjà utilisé, arrêter l'ancienne instance dans son terminal
avec Ctrl+C, ou démarrer sur un autre port :

```powershell
pnpm storybook -- --port 6007
```

Ouvrir alors <http://localhost:6007>.

Dans la barre d'outils de Storybook :

- **Theme** : clair ou sombre (`data-theme` sur `<html>`).
- **Density** : compact, default ou comfortable (`data-density` sur `<html>`).

### Tester les propriétés des composants

Chaque composant possède une story **Playground**. Dans l'onglet **Controls** ou dans la page **Docs**, modifiez directement ses propriétés : variantes, textes, valeurs, états désactivés/requis, listes et données. L'aperçu se met à jour immédiatement. Pour les champs contrôlés, les interactions dans l'aperçu mettent également à jour les valeurs des contrôles. Les callbacks sont consultables dans **Actions**.

Les contrôles sont définis à partir des contrats des composants ; les stories de comparaison de variantes et les exemples restent fixes.

### Rechargement des tokens pendant le développement

Les stories se rechargent à chaud quand vous modifiez un composant. Pour que les changements de tokens (`packages/tokens/src`) soient aussi pris en compte, lancez dans un second terminal :

```powershell
pnpm --filter @valcriss/backoffice-ds-tokens dev
```

### Build statique

```powershell
pnpm --filter @backoffice-ds/storybook build
```

Le résultat est dans `apps/storybook/storybook-static`.

## Lancer la démo backoffice en local

La démo (`apps/demo`) est une application React/Vite autonome qui consomme les packages du design system. Elle présente une navigation latérale repliable, un menu utilisateur avec avatar et une liste de demandes fictives avec recherche, filtre, pagination, détail, formulaires de création et de modification dans des boîtes de dialogue, et actions de validation/suppression. Le menu utilisateur ouvre le profil fictif et les préférences (thème, densité et mode maintenance simulé) dans des dialogues, sans quitter la page courante. La démo ne nécessite pas de backend.

Les composants sont documentés dans Storybook et dans leurs contrats. Les icônes intégrées proviennent de Font Awesome Free 6.7.2 ([attribution](packages/ui/src/internal/FONT-AWESOME.md)).

Depuis la racine du dépôt :

```powershell
pnpm install
pnpm demo
```

La commande `pnpm demo` construit automatiquement les dépendances du design system via Turbo, puis lance Vite. Ouvrir <http://localhost:5173>.

Après une mise à jour des noms ou des versions des packages du workspace, relancer
`pnpm install` à la racine avant de démarrer la démo ou Storybook. Les deux
applications utilisent les packages locaux du workspace, pas GitHub Packages.
Si le port 5173 est déjà utilisé, arrêter l'ancienne instance avec Ctrl+C ou
choisir un autre port :

```powershell
pnpm demo -- --port 5174
```

Pour construire la démo et prévisualiser le résultat de production :

```powershell
pnpm exec turbo run build --filter=@backoffice-ds/demo
pnpm --filter @backoffice-ds/demo preview
```

Ouvrir <http://localhost:4173>. Les modifications des données fictives restent en mémoire et sont réinitialisées au rechargement.

## Utiliser le design system dans un autre projet

Les trois packages sont distribués ensemble sur GitHub Packages, sous le
namespace du propriétaire du dépôt (`@valcriss`). Ils utilisent la même version.

| Package | Contenu |
|---|---|
| `@valcriss/backoffice-ds-ui` | Composants React, types TypeScript et CSS |
| `@valcriss/backoffice-ds-tokens` | Variables CSS et tokens JSON |
| `@valcriss/backoffice-ds-agent` | Instructions, catalogue, contrats, guides et exemples pour les agents IA |

### Installer les packages

Dans le projet consommateur (React 19), créer un fichier `.npmrc` :

```ini
@valcriss:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

Définir la variable d'environnement `GITHUB_PACKAGES_TOKEN` avec un token
GitHub (classic) disposant de `read:packages` et des droits d'accès aux packages.
Ne jamais inscrire la valeur du token dans le dépôt. Après publication :

```powershell
pnpm add @valcriss/backoffice-ds-ui@0.1.0 @valcriss/backoffice-ds-tokens@0.1.0
pnpm add -D @valcriss/backoffice-ds-agent@0.1.0
```

Importer les styles une seule fois au point d'entrée de l'application :

```tsx
import '@valcriss/backoffice-ds-tokens/css';
import '@valcriss/backoffice-ds-ui/styles.css';
import { Button } from '@valcriss/backoffice-ds-ui';
```

### Configurer Claude Code et Codex

Ajouter ces instructions au fichier `AGENTS.md` du projet consommateur :

```markdown
Toutes les interfaces doivent utiliser le Backoffice Design System.
Avant toute modification d'interface, lire et appliquer :
node_modules/@valcriss/backoffice-ds-agent/dist/AGENTS.md

Consulter le registre et les contrats relatifs aux composants utilisés.
Ne pas inventer de composants, de propriétés, de variants ni de tokens.
Importer les composants depuis @valcriss/backoffice-ds-ui.
```

Si le projet utilise un fichier `CLAUDE.md`, y ajouter `@AGENTS.md`.
Les agents n'ont pas besoin de cloner le dépôt du design system ou de lancer Storybook.

### Publier une version

Le workflow GitHub Actions `Publish packages` est déclenché par un tag
`vMAJEURE.MINEURE.CORRECTIF`. Il vérifie la cohérence des versions, le registre,
la compilation, les types, le lint et les tests avant de publier les trois archives npm.
Il utilise le `GITHUB_TOKEN` du workflow avec la permission `packages: write` ;
aucun secret supplémentaire n'est requis pour la publication depuis ce dépôt.

Pour préparer une nouvelle version (par exemple 0.1.3) :

```powershell
pnpm release:version 0.1.3
pnpm install --frozen-lockfile
pnpm release:check
git add package.json packages/ui/package.json packages/tokens/package.json packages/agent/package.json
git commit -m "chore: release 0.1.3"
git push origin main
git tag v0.1.3
git push origin v0.1.3
```

La commande `release:version` synchronise les quatre fichiers `package.json`
(racine, `packages/ui`, `packages/tokens`, `packages/agent`) sans créer de commit ni de tag.
Ne modifier ni la version racine seule ni la version d'un seul package.
Ne pas réutiliser un numéro déjà publié ou déplacer un tag existant.
Les packages créés peuvent rester privés ; gérer leur visibilité et l'accès
des autres dépôts dans GitHub Packages. En cas de publication partielle,
vérifier les versions déjà présentes avant de publier les archives manquantes.

## Autres commandes

```powershell
pnpm build         # tokens, ui, storybook, demo
pnpm test          # tests unitaires, accessibilité, contrats
pnpm typecheck
pnpm lint          # eslint + stylelint (interdit les valeurs brutes dans le CSS des composants)
pnpm registry      # régénère registry.json et llms.txt
```

## Structure

```
packages/tokens    tokens DTCG -> variables CSS + tokens.json
packages/ui        composants (contrat, exemples, tests, stories)
packages/agent     bundle de documentation pour les agents IA
apps/storybook     atelier pour les humains
apps/demo          exemple autonome de backoffice React
scripts/           génération du registre
```

## Ajouter un composant

Voir la checklist dans [AGENTS.md](AGENTS.md#contributing-a-component-checklist). Après chaque changement de tokens ou de contrat, lancez `pnpm registry`, la CI échoue si `registry.json` est périmé.

## Licence

[MIT](LICENSE). Les icônes Font Awesome Free incluses dans les composants restent sous [CC BY 4.0](packages/ui/src/internal/FONT-AWESOME.md).
