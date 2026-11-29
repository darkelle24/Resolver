# Revue EGM — F05, réception locale d'une inspection

29 novembre 2026. La décision de départ privilégie un dossier d'échange choisi manuellement. Le périmètre couvre le chargeur Godot d'exemple et la réception dans l'Inspector de bureau.

## Relectures indépendantes

| Relecteur | Cible | Résultat |
| --- | --- | --- |
| Design Critic | Périmètre et contrat de F05 | Terminé. Contradiction entre dossier et appariement, formats d'erreur, durée de conservation, confidentialité et coût de capture. |
| Implementation Readiness | Plan, sources et critères vérifiables | Terminé. Frontière de lecture, transitions de session, formulation des critères et cas de test précisés. |
| Codebase Details | Fiche révisée, chargeur et flux d'import | Terminé. Formats d'export, vérifications après lecture, comportement à l'échéance et couverture du flux avec brouillon. |

## Résolution des constats

- La fiche place le choix du dossier et les permissions du système au centre de la réception. L'appariement et les commandes relèvent d'une étape ultérieure. Le dossier peut contenir des données de jeu et son nom n'atteste pas l'identité de l'écrivain.
- Le chargeur consomme l'armement sur une invocation avec un handle préparé. Il réutilise l'export existant et publie atomiquement, y compris l'erreur autonome si la conversion échoue avant l'explication. La limite de 8 Mio porte sur le transport.
- Le lecteur borne les octets lus, vérifie le dossier, le fichier ouvert et le fichier encore publié à la fin de la lecture. L'absence du fichier final permet de continuer à attendre. Le choix d'un dossier, l'arrêt et les retours tardifs sont couverts. Une opération du système déjà engagée peut se terminer après l'annulation.
- L'éditeur Angular conserve la comparaison et le brouillon à la réception. L'import a lieu sur demande et utilise le chargement commun. La gestion des dossiers après un arrêt brutal est décrite dans la fiche.

## Vérifications effectuées

- Suite de l'Inspector sur Windows, 102 tests réussis. Les tests supplémentaires couvrent notamment la publication atomique, la limite à 8 Mio, la détection d'un remplacement de dossier, les liens, l'UTF-8 invalide, l'expiration, l'annulation et la conservation d'un brouillon.
- Build Angular de production et deux contrôles de politique hors ligne réussis.
- Suite du cœur Resolver, 103 contrôles réussis.
- Construction du portable Windows x64 non signé réussie. L'archive applicative contient le lecteur et le pont IPC.
- Paquets Resolver reconstruits dans un cache de vérification et projet consommateur compilé. Smoke Godot .NET 4.7.2 réussi. Il vérifie la publication unique, le diagnostic autonome, la conservation du résultat lors d'une erreur d'écriture provoquée et le nettoyage.
- Deux exports produits par le smoke ont transité par le lecteur de l'Inspector et sa normalisation. Le résultat `500` et le diagnostic `INVALID_ARGUMENT` ont été vérifiés. Le bundle Electron empaqueté a aussi affiché le résultat `500` via le renderer et son vrai pont IPC, avec un sélecteur natif simulé.
- Chemins et ancres des liens documentaires ajoutés contrôlés. `git diff --check` et `graphify update .` réussis.

La vérification de l'interface empaquetée utilisait une fenêtre masquée et un dossier de test. La sélection manuelle dans le dialogue Windows et les autres plateformes restent hors de cette vérification.

[Contrat F05](../proposals/F05_LIAISON_JEU_DIAGNOSTIC.md) · [Guide de l'Inspector](../../tools/trace-viewer/README.md#receive-the-next-game-inspection)
