# 📝 Comment mettre à jour les témoignages

## 🎯 Fichier à modifier
**`/src/data/reviews.json`**

---

## ✏️ Ajouter un nouvel avis Google

### 1️⃣ Ouvre le fichier `reviews.json`

### 2️⃣ Copie ce modèle :
```json
{
  "initials": "I.N.",
  "text": "Colle ici le texte de l'avis Google",
  "stars": 5,
  "gradient": "bg-gradient-to-br from-[#7DB8CC] to-[#5A9DB5]"
}
```

### 3️⃣ Ajoute-le dans la liste

**AVANT :**
```json
[
  {
    "initials": "H.R.",
    "text": "...",
    "stars": 5,
    "gradient": "bg-gradient-to-br from-[#7DB8CC] to-[#5A9DB5]"
  }
]
```

**APRÈS :**
```json
[
  {
    "initials": "H.R.",
    "text": "...",
    "stars": 5,
    "gradient": "bg-gradient-to-br from-[#7DB8CC] to-[#5A9DB5]"
  },
  {
    "initials": "I.N.",
    "text": "Nouvel avis ici",
    "stars": 5,
    "gradient": "bg-gradient-to-br from-[#F5A6BD] to-[#E895AA]"
  }
]
```

⚠️ **N'oublie pas la virgule** entre les avis !

---

## 🎨 Choix du gradient (couleur de l'avatar)

Utilise ces 3 couleurs en alternance :

1. **Bleu** : `"bg-gradient-to-br from-[#7DB8CC] to-[#5A9DB5]"`
2. **Rose** : `"bg-gradient-to-br from-[#F5A6BD] to-[#E895AA]"`
3. **Violet** : `"bg-gradient-to-br from-[#9B7EBD] to-[#8A6DAC]"`

---

## ❌ Supprimer un avis

Supprime simplement le bloc entier (entre les `{ }`) et **n'oublie pas d'ajuster les virgules**.

---

## ✅ C'est tout !

Dès que tu sauvegardes le fichier, **le site se met à jour automatiquement** ! 🎉

---

## 📋 Exemple complet

```json
[
  {
    "initials": "H.R.",
    "text": "Une ostéopathe exceptionnelle !",
    "stars": 5,
    "gradient": "bg-gradient-to-br from-[#7DB8CC] to-[#5A9DB5]"
  },
  {
    "initials": "S.M.",
    "text": "J'ai rencontré Sophie pendant ma grossesse...",
    "stars": 5,
    "gradient": "bg-gradient-to-br from-[#F5A6BD] to-[#E895AA]"
  }
]
```
