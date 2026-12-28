# 3apic
# 3APIC

تطبيق مجاني لمراجعة دروس السنة الثالثة إعدادي بالمغرب، والاستعداد للامتحان المحلي والامتحان الجهوي. يعمل بدون إنترنت، ما عدا روابط الامتحانات.

Application de révision pour la 3e année collège au Maroc (3APIC). Elle fonctionne hors ligne, sauf les liens vers les examens.

## المحتوى | Contenu

- **8 مواد | 8 matières** : maths, physique-chimie, SVT, العربية, français, English, الاجتماعيات, التربية الإسلامية
- **130 درسا | 130 leçons** : résumé, exemple corrigé et piège à éviter
- **812 سؤالا | 812 questions** à choix multiples, avec explication
- **11 امتحانا تجريبيا | 11 examens blancs** avec corrigé
- **روابط الامتحانات | Liens** vers des examens régionaux et locaux publiés sur d'autres sites, avec correction quand elle existe

## الاستعمال | Utilisation

1. حمّل الملف `3apic.html`. | Télécharger `3apic.html`.
2. افتحه في المتصفح. | L'ouvrir dans un navigateur.

التقدم والنقط يحفظان في متصفحك فقط. | La progression reste enregistrée dans le navigateur.

## التعديل | Modifier l'application

Le contenu se trouve dans `src/` : un fichier par matière (les maths en ont trois), `examens.json` pour les liens et `modele.html` pour l'interface.

```
python build.py
node verifier.js
```

`build.py` génère `3apic.html`. `verifier.js` contrôle les leçons et les questions.

## تنبيه | À savoir

- الدروس ملخصات للمراجعة ولا تعوض الكتاب المدرسي ولا الأستاذ. دروس التربية الإسلامية لم يراجعها أستاذ بعد.
- Les leçons sont des résumés : elles ne remplacent ni le manuel ni le professeur. Celles d'éducation islamique n'ont pas encore été relues par un enseignant.
- Les examens appartiennent à leurs auteurs : ce dépôt contient seulement des liens.
