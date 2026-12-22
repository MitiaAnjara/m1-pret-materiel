# Journal de la séance 1 : HTML, CSS et Bootstrap

| |                                          |
|---|------------------------------------------|
| **Numéro ETU** | ETU003263                                |
| **Nom et prénom** |Anjaramandresiarisoa Fiononana Mitia                                    |
| **Date** |                        22/12/2026                  |
| **Durée réelle** |                                          |
| **Dépôt public** |                        https://github.com/MitiaAnjara/m1-pret-materiel.git                  |
| **Chemin de ce journal** | `journal/seance-01/journal-seance-01.md` |
| **Dernier commit** |                                          |

---

## 1. Avant de commencer (3 min)

Auto-évaluation de départ : cochez le niveau perçu, de 1 (jamais fait) à 4 (je pourrais l'enseigner).

| Compétence                        | 1   | 2   | 3   | 4   |
| --------------------------------- | --- | --- | --- | --- |
| Structure d'une page HTML         | ☐   | ☐   | ☐   | ☒   |
| Formulaire HTML                   | ☐   | ☐   | ☐   | ☒   |
| CSS (sélecteurs, boîte, priorité) | ☐   | ☒   | ☐   | ☐   |
| Grille Bootstrap                  | ☐   | ☐   | ☒   | ☐   |
| Tests responsive                  | ☐   | ☒   | ☐   | ☐   |

---

## 2. Journal des étapes

Une ligne par étape, remplie pendant le travail.

| Heure | Partie | Actions réalisées                                                                                                                                                                                                                                                                          | Difficulté rencontrée                                                                                                                                 | Solution trouvée                                                                                                                                                                                                                   |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 22:15 | 1      | Squelette de `liste.html` complété (8 trous), trois équipements ajoutés et réponses sur `meta viewport`, `thead` et `tbody` rédigées.                                                                                                                                                      | Validation HTML impossible : le service du W3C était indisponible le 22 décembre 2026.                                                                | Indisponibilité documentée dans le journal ; validation à refaire lorsque le service sera disponible.                                                                                                                              |
| 22:59 | 2      | Squelette de `formulaire.html` complété (4 trous), trois équipements ajoutés à la liste de choix .                                                                                                                                                                                         |                                                                                                                                                       |                                                                                                                                                                                                                                    |
| 23:08 | 3      | Avec l'aide de l'IA, intégration de la navigation responsive sur les deux pages, du lien actif, des conteneurs et marges, du tableau rayé avec survol et pastilles, des boutons « Voir », du formulaire Bootstrap avec dates en `col-md-6`, du bouton principal et du pied de page commun. | Difficulté à m'orienter dans la documentation Bootstrap et à repérer le composant de navigation ainsi que les classes adaptées au cahier des charges. | Consultation de la documentation officielle avec l'IA, puis intégration par l'IA des classes Bootstrap 5.3 et déplacement du bundle JavaScript avant `</body>`. Code, liens et labels vérifiés ; tests visuels aux trois largeurs. |
| 23:58 | 4      | construction du html,bootstrap du detail.html. lien du bouton emprunter et voir                                                                                                                                                                                                            |                                                                                                                                                       |                                                                                                                                                                                                                                    |
|       | 5      |                                                                                                                                                                                                                                                                                            |                                                                                                                                                       |                                                                                                                                                                                                                                    |
|       | 6      |                                                                                                                                                                                                                                                                                            |                                                                                                                                                       |                                                                                                                                                                                                                                    |

### Questions posées par le TP

**Partie 1 : à quoi sert `meta viewport` ? Pourquoi séparer `thead` et `tbody` ?**

> Réponse : indique au navigateur comment dimensionner et mettre à l'échelle la page selon l'écran de l'appareil, surtout sur mobile. Sans cette balise, le téléphone affiche la page comme sur un ordinateur, puis la réduit : tout devient minuscule.
> le thead et le tbody sont séparer pour mieux structurer les données, et pour mieux gérer l'affichage:
> thead regroupe les lignes des entête 
> tbody regoupe les lignes de données 

**Partie 2 : quelle différence entre `id` et `name` ? Laquelle servira à PHP ?**

> Réponse : Id est l'identifiant d'un élément de manière unique et sert à associé le label au champ
> name donne le nom sous lequel la valeur du champ est envoyé . Donc c'est le name qui est utilisé au php

**Partie 4 : à quelle largeur la navigation se replie-t-elle ? Quelle classe commande ce seuil ?**

> Réponse :756  . C'est le **`navbar-expand-md`**

---

## 3. Journal IA

Un bloc par échange. Si aucune IA n'est utilisée, écrivez « aucun usage » et passez à la section suivante.

### Échange n° 1

- **Partie / niveau** : Partie 3/niveau 2
- **Essai seul avant le prompt** (durée, résultat) :5minutes j'ai regadé la documentation bootstrap , et j'ai eu du mâl à m'orienté donc j'ai préférer demandé à l'ia de m'aider .
- **Prompt envoyé** :j'aimerai que tu m'aide a faire un barre responsive avec marque, 2 liens, bouton de repli sur mobile, lien de la page courante visible. en bootstrap5.3 montre moi où se trouve le navbar via le documentation bootstrap5.3 stp
- **Réponse retenue** (résumé) : 
	- **`navbar-expand-md`** : menu replié sous **768 px**, déplié à partir de cette largeur.
	- **`navbar-brand`** : la marque.
	- **`navbar-toggler`** : le bouton du menu mobile.
	- **`data-bs-target="#menuPrincipal"`** : cible le bloc portant `id="menuPrincipal"`.
	- **`active fw-bold`** : distingue visuellement la page courante ; `aria-current="page"` l’indique aux technologies d’assistance.
- **Réponse rejetée ou modifiée**, avec la raison :
- **Vérification effectuée** (documentation, test dans le navigateur, validateur) :
- **Apprentissage** (une phrase, avec vos mots) :

### Échange n° 2

- **Partie / niveau** :
- **Essai seul avant le prompt** :
- **Prompt envoyé** :
- **Réponse retenue** :
- **Réponse rejetée ou modifiée** :
- **Vérification effectuée** :
- **Apprentissage** :

*(Dupliquez le bloc autant de fois que nécessaire.)*

---

## 4. Erreurs et corrections

| Symptôme ou message | Cause trouvée | Correction | Comment l'éviter |
|---|---|---|---|
| | | | |

---

## 5. Défi de niveau 3 (si réalisé)

- **Défi choisi** (A, B, C ou D) :
- **Démarche suivie** :
- **Résultat** (captures dans `journal/seance-01/captures/`) :
- **Limites constatées** :

Pour le défi C (Tailwind), complétez la comparaison :

| Critère | Bootstrap | Tailwind |
|---|---|---|
| Nombre de classes sur la page liste | | |
| Lisibilité du HTML | | |
| Rapidité pour obtenir un premier résultat | | |
| Liberté de personnalisation | | |

---

## 6. Auto-évaluation finale (sans IA, de mémoire)

**1. Quatre balises sémantiques de structure et leur rôle**

> 

**2. Pourquoi associer `label` et champ avec `for` et `id` ?**

> 

**3. Effet de `col-md-6` à 500 px, puis à 900 px**

> 

**4. Différence entre `container` et `container-fluid`**

> 

**5. Priorité entre `style.css` et Bootstrap pour une même propriété**

> 

**6. Intérêt et coût d'un framework CSS**

> 

---

## 7. Bilan

- **Une notion maintenant claire** :
- **Une notion encore floue** :
- **Une ligne de code que je ne saurais pas expliquer** (fichier, ligne) :
- **Part du travail assistée par l'IA** (estimation en %) :
- **Question à poser en début de séance 2** :

### Niveau perçu après la séance

| Compétence | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Structure d'une page HTML | ☐ | ☐ | ☐ | ☐ |
| Formulaire HTML | ☐ | ☐ | ☐ | ☐ |
| CSS (sélecteurs, boîte, priorité) | ☐ | ☐ | ☐ | ☐ |
| Grille Bootstrap | ☐ | ☐ | ☐ | ☐ |
| Tests responsive | ☐ | ☐ | ☐ | ☐ |

---

## 8. Liste de contrôle avant rendu

- [ ] Pages validées sans erreur
- [ ] Numéro ETU renseigné en tête de journal
- [ ] Journal placé dans `journal/seance-01/` du dépôt public
- [ ] Captures à 360, 768 et 1280 px dans `journal/seance-01/captures/`
- [ ] Sources placées dans `seance-01/`, commits poussés
- [ ] Tag `seance-01` créé et poussé
