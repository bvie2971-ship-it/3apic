/* Leçons du semestre 1 (examen local).
   $...$ = maths : frac{a}{b} sqrt{a} vec{AB} ang{ABC} ^{n} ; **...** = surligné.
   q : [question, BONNE réponse, faux, faux, faux, explication] (l'ordre est mélangé à l'affichage) */
var CH = [];

CH.push({ id: 1, s: 1, d: "alg", t: "Calcul littéral et puissances", ar: "الحساب الحرفي والقوى",
  arx: "النشر هو تحويل جداء إلى مجموع، والتعميل هو العكس: تحويل مجموع إلى جداء. المتطابقات الهامة الثلاث هي المفتاح ديال هاد الدرس.",
  pts: [
    "**Développer**, c'est transformer un produit en somme : $k(a+b)=ka+kb$ et $(a+b)(c+d)=ac+ad+bc+bd$.",
    "**Factoriser**, c'est l'inverse : on cherche un facteur commun ou une identité remarquable.",
    "Les trois identités remarquables :<br>$(a+b)^2=a^2+2ab+b^2$<br>$(a-b)^2=a^2-2ab+b^2$<br>$(a-b)(a+b)=a^2-b^2$",
    "Puissances : $a^m * a^n=a^{m+n}$ ; $frac{a^m}{a^n}=a^{m-n}$ ; $(a^m)^n=a^{mn}$ ; $a^{-n}=frac{1}{a^n}$ (avec $a$ non nul).",
    "**Écriture scientifique** : $a * 10^n$ avec $1 <= a < 10$ et $n$ entier. Exemple : $0,0047=4,7 * 10^{-3}$."],
  ex: { q: "Factoriser $E=(3x+1)^2-16$.", s: ["On reconnaît $a^2-b^2$ avec $a=3x+1$ et $b=4$.", "$E=(3x+1-4)(3x+1+4)$", "$E=(3x-3)(3x+5)=3(x-1)(3x+5)$"] },
  trap: "$(a+b)^2$ n'est pas égal à $a^2+b^2$ : n'oublie jamais le double produit $2ab$.",
  q: [
    ["Développer $(x+5)^2$ :", "$x^2+10x+25$", "$x^2+25$", "$x^2+5x+25$", "$x^2+10x+10$", "Double produit : $2 * x * 5=10x$, et $5^2=25$."],
    ["Développer $(2x-3)^2$ :", "$4x^2-12x+9$", "$4x^2-9$", "$4x^2-6x+9$", "$2x^2-12x+9$", "$(2x)^2=4x^2$ et le double produit vaut $2 * 2x * 3=12x$."],
    ["Factoriser $x^2-49$ :", "$(x-7)(x+7)$", "$(x-7)^2$", "$(x+7)^2$", "$x(x-49)$", "C'est $a^2-b^2$ avec $a=x$ et $b=7$."],
    ["Factoriser $6x^2+9x$ :", "$3x(2x+3)$", "$3x(2x+9)$", "$6x(x+3)$", "$3(2x+3)$", "Le facteur commun est $3x$ : $3x * 2x=6x^2$ et $3x * 3=9x$."],
    ["Quelle phrase décrit « factoriser » ?", "Transformer une somme en produit", "Transformer un produit en somme", "Réduire une somme", "Calculer la valeur de l'expression", "Factoriser donne un produit ; développer donne une somme."],
    ["L'écriture scientifique de $0,00036$ est :", "$3,6 * 10^{-4}$", "$36 * 10^{-5}$", "$3,6 * 10^4$", "$0,36 * 10^{-3}$", "Le premier facteur doit être entre 1 et 10 ; on décale la virgule de 4 rangs."],
    ["$frac{10^5 * 10^{-2}}{10^4}$ est égal à :", "$10^{-1}$", "$10^{7}$", "$10^{-14}$", "$10^{1}$", "$5+(-2)-4=-1$."],
    ["Factoriser $x^2-6x+9$ :", "$(x-3)^2$", "$(x+3)^2$", "$(x-3)(x+3)$", "$(x-9)^2$", "$x^2-2 * x * 3+3^2=(x-3)^2$."]] });

CH.push({ id: 2, s: 1, d: "alg", t: "Racines carrées", ar: "الجذور المربعة",
  arx: "الجذر المربع لعدد موجب a هو العدد الموجب اللي مربعو كيساوي a. الجذر ديال الجداء كيتفرق، ولكن الجذر ديال المجموع ما كيتفرقش.",
  pts: [
    "Pour $a >= 0$, $sqrt{a}$ est **le nombre positif dont le carré est $a$** : $(sqrt{a})^2=a$.",
    "Pour tout réel $a$ positif : $sqrt{a^2}=a$. Exemple : $sqrt{81}=9$.",
    "Produit et quotient : $sqrt{ab}=sqrt{a} * sqrt{b}$ et $sqrt{frac{a}{b}}=frac{sqrt{a}}{sqrt{b}}$ (avec $b>0$).",
    "**Simplifier** : on fait apparaître un carré parfait. $sqrt{50}=sqrt{25 * 2}=5sqrt{2}$.",
    "**Rendre rationnel un dénominateur** : on multiplie par $sqrt{a}$, ou par le conjugué. Le conjugué de $sqrt{5}-1$ est $sqrt{5}+1$."],
  ex: { q: "Écrire $frac{4}{sqrt{5}-1}$ sans racine au dénominateur.", s: ["On multiplie en haut et en bas par le conjugué $sqrt{5}+1$.", "Dénominateur : $(sqrt{5}-1)(sqrt{5}+1)=5-1=4$.", "$frac{4(sqrt{5}+1)}{4}=sqrt{5}+1$"] },
  trap: "$sqrt{a+b}$ n'est pas $sqrt{a}+sqrt{b}$. Vérifie : $sqrt{9+16}=5$ mais $sqrt{9}+sqrt{16}=7$.",
  q: [
    ["$sqrt{72}$ est égal à :", "$6sqrt{2}$", "$2sqrt{6}$", "$36sqrt{2}$", "$8sqrt{3}$", "$72=36 * 2$ et $sqrt{36}=6$."],
    ["$sqrt{18}+sqrt{8}$ est égal à :", "$5sqrt{2}$", "$sqrt{26}$", "$13sqrt{2}$", "$5sqrt{4}$", "$sqrt{18}=3sqrt{2}$ et $sqrt{8}=2sqrt{2}$."],
    ["$(2sqrt{3})^2$ est égal à :", "$12$", "$6$", "$36$", "$4sqrt{3}$", "$2^2 * (sqrt{3})^2=4 * 3=12$."],
    ["$sqrt{9+16}$ est égal à :", "$5$", "$7$", "$25$", "$12$", "On calcule d'abord la somme : $sqrt{25}=5$."],
    ["$frac{6}{sqrt{3}}$ est égal à :", "$2sqrt{3}$", "$sqrt{2}$", "$3sqrt{3}$", "$6sqrt{3}$", "$frac{6sqrt{3}}{3}=2sqrt{3}$."],
    ["$(sqrt{7}-2)(sqrt{7}+2)$ est égal à :", "$3$", "$5$", "$11$", "$7-4sqrt{7}$", "$(sqrt{7})^2-2^2=7-4=3$."],
    ["Quel est le conjugué de $sqrt{3}+sqrt{2}$ ?", "$sqrt{3}-sqrt{2}$", "$-sqrt{3}-sqrt{2}$", "$sqrt{5}$", "$sqrt{6}$", "On change le signe entre les deux termes ; le produit vaut alors $3-2=1$."],
    ["$sqrt{frac{49}{4}}$ est égal à :", "$frac{7}{2}$", "$frac{49}{2}$", "$frac{7}{4}$", "$frac{45}{2}$", "$frac{sqrt{49}}{sqrt{4}}=frac{7}{2}$."]] });

CH.push({ id: 3, s: 1, d: "alg", t: "Ordre et opérations", ar: "الترتيب والعمليات",
  arx: "إلا ضربنا متفاوتة فعدد سالب، كنقلبو المنحى. وفي التأطير: ما كنطرحوش وما كنقسموش مباشرة، كندوزو من المقابل أو المقلوب.",
  pts: [
    "**Comparer** $a$ et $b$, c'est étudier le signe de $a-b$ : si $a-b <= 0$ alors $a <= b$.",
    "On peut ajouter un même nombre aux deux membres sans changer le sens.",
    "Multiplier par un nombre **positif** garde le sens ; par un nombre **négatif**, le sens **change**.",
    "Pour deux positifs : $a <= b$ équivaut à $a^2 <= b^2$ et à $sqrt{a} <= sqrt{b}$. Et si $0<a<=b$, alors $frac{1}{b} <= frac{1}{a}$.",
    "**Encadrer** : on additionne membre à membre. Pour $x-y$, on encadre d'abord $-y$ ; pour $frac{x}{y}$, on encadre d'abord $frac{1}{y}$."],
  ex: { q: "$2 <= x <= 5$ et $1 <= y <= 3$. Encadrer $x-y$.", s: ["On encadre $-y$ : $-3 <= -y <= -1$.", "On additionne : $2-3 <= x-y <= 5-1$.", "$-1 <= x-y <= 4$"] },
  trap: "Ne soustrais jamais deux encadrements membre à membre : passe par l'opposé $-y$.",
  q: [
    ["Si $a <= b$, alors :", "$-3a >= -3b$", "$-3a <= -3b$", "$a+2 >= b+2$", "$3a >= 3b$", "Multiplier par $-3$ (négatif) change le sens."],
    ["Comparer $3sqrt{2}$ et $4$ :", "$3sqrt{2}>4$", "$3sqrt{2}<4$", "$3sqrt{2}=4$", "On ne peut pas comparer", "Les carrés : $18>16$, et les deux nombres sont positifs."],
    ["$1 <= x <= 3$ et $2 <= y <= 4$. Alors :", "$3 <= x+y <= 7$", "$5 <= x+y <= 12$", "$3 <= x+y <= 6$", "$-1 <= x+y <= 1$", "On additionne les bornes : $1+2$ et $3+4$."],
    ["Si $2 <= y <= 5$, alors :", "$-5 <= -y <= -2$", "$-2 <= -y <= -5$", "$2 <= -y <= 5$", "$-7 <= -y <= -4$", "On multiplie par $-1$ : le sens change, les bornes s'échangent."],
    ["$4 <= x <= 6$ et $1 <= y <= 3$. Alors :", "$1 <= x-y <= 5$", "$3 <= x-y <= 3$", "$3 <= x-y <= 5$", "$1 <= x-y <= 3$", "$-3 <= -y <= -1$, puis $4-3=1$ et $6-1=5$."],
    ["Si $2 <= x <= 4$, alors :", "$frac{1}{4} <= frac{1}{x} <= frac{1}{2}$", "$frac{1}{2} <= frac{1}{x} <= frac{1}{4}$", "$-4 <= frac{1}{x} <= -2$", "$2 <= frac{1}{x} <= 4$", "L'inverse change l'ordre pour des nombres positifs."],
    ["Pour comparer $a$ et $b$, on calcule $a-b$ et on trouve $-0,3$. Donc :", "$a<b$", "$a>b$", "$a=b$", "On ne peut pas conclure", "Une différence négative signifie que $a$ est le plus petit."],
    ["$2 <= x <= 3$ et $4 <= y <= 5$. Alors :", "$8 <= xy <= 15$", "$6 <= xy <= 8$", "$8 <= xy <= 12$", "$10 <= xy <= 15$", "Tout est positif : on multiplie les bornes, $2 * 4$ et $3 * 5$."]] });

CH.push({ id: 4, s: 1, d: "geo", t: "Théorème de Thalès", ar: "مبرهنة طاليس", fig: "thales",
  arx: "المبرهنة المباشرة كنستعملوها باش نحسبو الأطوال (ملي يكون عندنا التوازي). والمبرهنة العكسية باش نبينو التوازي.",
  pts: [
    "**Théorème direct** : $M$ sur $(AB)$, $N$ sur $(AC)$. Si $(MN)//(BC)$, alors $frac{AM}{AB}=frac{AN}{AC}=frac{MN}{BC}$.",
    "Il sert à **calculer des longueurs**.",
    "**Réciproque** : si $frac{AM}{AB}=frac{AN}{AC}$ et si $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés **dans le même ordre**, alors $(MN)//(BC)$.",
    "Elle sert à **montrer un parallélisme**.",
    "Si les deux rapports sont différents, les droites ne sont pas parallèles."],
  ex: { q: "$(MN)//(BC)$, $AM=2$, $AB=6$ et $AC=9$. Calculer $AN$.", s: ["D'après Thalès : $frac{AM}{AB}=frac{AN}{AC}$.", "$frac{2}{6}=frac{AN}{9}$", "$AN=frac{2 * 9}{6}=3$"] },
  trap: "Les rapports partent toujours du sommet commun $A$ : c'est $frac{AM}{AB}$ et pas $frac{AM}{MB}$.",
  q: [
    ["$(MN)//(BC)$, $M$ sur $[AB]$, $N$ sur $[AC]$. Quelle égalité est vraie ?", "$frac{AM}{AB}=frac{MN}{BC}$", "$frac{AM}{MB}=frac{MN}{BC}$", "$frac{AB}{AM}=frac{AN}{AC}$", "$frac{AM}{AC}=frac{AN}{AB}$", "Les rapports sont pris depuis le sommet $A$, petit sur grand."],
    ["Avec $(MN)//(BC)$, $AM=3$, $AB=12$ et $BC=8$, on trouve $MN=$", "$2$", "$4$", "$32$", "$4,5$", "$frac{MN}{8}=frac{3}{12}$ donc $MN=2$."],
    ["Pour montrer que deux droites sont parallèles, on utilise :", "La réciproque de Thalès", "Le théorème direct de Thalès", "Le théorème de Pythagore", "L'angle inscrit", "Le théorème direct suppose déjà le parallélisme."],
    ["$AM=2$, $AB=5$, $AN=4$, $AC=10$, points alignés dans le même ordre. Alors :", "$(MN)//(BC)$", "$(MN)$ et $(BC)$ sont sécantes", "$(MN)$ est perpendiculaire à $(BC)$", "On ne peut rien dire", "$frac{2}{5}=frac{4}{10}=0,4$."],
    ["$AM=3$, $AB=5$, $AN=4$, $AC=6$. Alors :", "$(MN)$ et $(BC)$ ne sont pas parallèles", "$(MN)//(BC)$", "$MN=BC$", "$M$ est le milieu de $[AB]$", "$frac{3}{5}=0,6$ mais $frac{4}{6}$ vaut environ $0,67$."],
    ["Quelle condition faut-il citer avec la réciproque ?", "Les points sont alignés dans le même ordre", "Le triangle est rectangle", "Les longueurs sont entières", "Le triangle est isocèle", "Sans l'ordre des points, l'égalité des rapports ne suffit pas."],
    ["$M$ est le milieu de $[AB]$ et $N$ celui de $[AC]$. Si $BC=14$, alors $MN=$", "$7$", "$14$", "$28$", "$3,5$", "Le rapport vaut $frac{1}{2}$ : $MN$ est la moitié de $BC$."],
    ["$(AB)//(CD)$, $(AD)$ et $(BC)$ se coupent en $O$. $OA=2$, $OD=6$, $AB=5$. Alors $CD=$", "$15$", "$10$", "$9$", "$30$", "$frac{OA}{OD}=frac{AB}{CD}$ : $CD=frac{6 * 5}{2}=15$."]] });

CH.push({ id: 5, s: 1, d: "geo", t: "Théorème de Pythagore", ar: "مبرهنة فيثاغورس", fig: "pyth",
  arx: "المبرهنة المباشرة: المثلث قائم، كنحسبو الضلع. العكسية: عندنا الأضلاع الثلاثة، كنبينو أن المثلث قائم الزاوية.",
  pts: [
    "**Théorème direct** : si $ABC$ est rectangle en $A$, alors $BC^2=AB^2+AC^2$.",
    "L'**hypoténuse** est le côté opposé à l'angle droit ; c'est le plus long.",
    "Pour un côté de l'angle droit : $AB^2=BC^2-AC^2$.",
    "**Réciproque** : si $BC^2=AB^2+AC^2$, alors $ABC$ est rectangle en $A$.",
    "Si l'égalité est fausse (avec le plus grand côté), le triangle n'est pas rectangle."],
  ex: { q: "$ABC$ est rectangle en $A$, $BC=10$ et $AC=6$. Calculer $AB$.", s: ["$BC^2=AB^2+AC^2$", "$AB^2=10^2-6^2=100-36=64$", "$AB=sqrt{64}=8$"] },
  trap: "Pour la réciproque, calcule séparément le carré du plus grand côté et la somme des deux autres carrés, puis compare.",
  q: [
    ["$ABC$ est rectangle en $B$. L'hypoténuse est :", "$[AC]$", "$[AB]$", "$[BC]$", "Cela dépend des longueurs", "C'est le côté opposé à l'angle droit $B$."],
    ["Triangle rectangle de côtés de l'angle droit $5$ et $12$. L'hypoténuse mesure :", "$13$", "$17$", "$sqrt{119}$", "$169$", "$25+144=169$ et $sqrt{169}=13$."],
    ["$ABC$ rectangle en $A$, $BC=7$, $AB=5$. Alors $AC=$", "$2sqrt{6}$", "$2$", "$sqrt{74}$", "$24$", "$49-25=24$ et $sqrt{24}=2sqrt{6}$."],
    ["Un triangle de côtés $6$, $8$ et $10$ est :", "rectangle", "équilatéral", "isocèle", "quelconque, sans angle droit", "$6^2+8^2=36+64=100=10^2$."],
    ["Un triangle de côtés $4$, $5$ et $6$ est-il rectangle ?", "Non, car $36$ est différent de $41$", "Oui, car $4+5>6$", "Oui, car $16+25=36$", "On ne peut pas savoir", "$6^2=36$ et $4^2+5^2=41$."],
    ["$AB=sqrt{3}$, $AC=1$, $BC=2$. Le triangle $ABC$ est rectangle en :", "$A$", "$B$", "$C$", "Il n'est pas rectangle", "$BC^2=4=3+1$ ; l'angle droit est opposé à $[BC]$."],
    ["La diagonale d'un carré de côté $5$ mesure :", "$5sqrt{2}$", "$10$", "$25$", "$sqrt{10}$", "$25+25=50$ et $sqrt{50}=5sqrt{2}$."],
    ["Quand utilise-t-on la réciproque de Pythagore ?", "Pour prouver qu'un triangle est rectangle", "Pour calculer un angle", "Pour calculer une longueur dans un triangle rectangle", "Pour prouver un parallélisme", "On connaît les trois côtés et on cherche l'angle droit."]] });

CH.push({ id: 6, s: 1, d: "geo", t: "Calcul trigonométrique", ar: "الحساب المثلثي", fig: "trigo",
  arx: "فالمثلث القائم: cos = المجاور على الوتر، sin = المقابل على الوتر، tan = المقابل على المجاور. وعقل: cos² + sin² = 1.",
  pts: [
    "Dans un triangle rectangle, pour un angle aigu $x$ : $cos x=frac{adjacent}{hypoténuse}$, $sin x=frac{opposé}{hypoténuse}$, $tan x=frac{opposé}{adjacent}$.",
    "$0<cos x<1$ et $0<sin x<1$.",
    "Relations : **$cos^2 x+sin^2 x=1$** et $tan x=frac{sin x}{cos x}$.",
    "**Angles complémentaires** ($a+b=90°$) : $sin a=cos b$, $cos a=sin b$ et $tan a * tan b=1$.",
    "Valeurs à connaître : $cos 60°=sin 30°=frac{1}{2}$ ; $cos 45°=sin 45°=frac{sqrt{2}}{2}$ ; $cos 30°=sin 60°=frac{sqrt{3}}{2}$ ; $tan 45°=1$."],
  ex: { q: "$x$ est un angle aigu avec $cos x=frac{3}{5}$. Calculer $sin x$ et $tan x$.", s: ["$sin^2 x=1-frac{9}{25}=frac{16}{25}$", "$sin x>0$ donc $sin x=frac{4}{5}$", "$tan x=frac{4}{5} * frac{5}{3}=frac{4}{3}$"] },
  trap: "Le côté opposé dépend de l'angle choisi : repère d'abord l'angle, puis nomme les côtés.",
  q: [
    ["$ABC$ est rectangle en $A$. $cos ang{ABC}$ est égal à :", "$frac{AB}{BC}$", "$frac{AC}{BC}$", "$frac{AC}{AB}$", "$frac{BC}{AB}$", "Pour l'angle en $B$, le côté adjacent est $[AB]$ et l'hypoténuse est $[BC]$."],
    ["$ABC$ rectangle en $A$, $AB=3$, $AC=4$, $BC=5$. $sin ang{ABC}=$", "$frac{4}{5}$", "$frac{3}{5}$", "$frac{4}{3}$", "$frac{3}{4}$", "Le côté opposé à $B$ est $AC=4$."],
    ["Lequel de ces nombres ne peut pas être le sinus d'un angle aigu ?", "$frac{5}{4}$", "$frac{4}{5}$", "$frac{sqrt{3}}{2}$", "$0,1$", "Un sinus d'angle aigu est toujours strictement plus petit que 1."],
    ["Si $sin x=frac{1}{3}$ ($x$ aigu), alors $cos x=$", "$frac{2sqrt{2}}{3}$", "$frac{2}{3}$", "$frac{8}{9}$", "$3$", "$cos^2 x=1-frac{1}{9}=frac{8}{9}$ et $sqrt{8}=2sqrt{2}$."],
    ["$cos^2 20°+cos^2 70°$ est égal à :", "$1$", "$cos^2 90°$", "$2$", "$0$", "$cos 70°=sin 20°$, donc la somme vaut $cos^2 20°+sin^2 20°=1$."],
    ["$sin 35°$ est égal à :", "$cos 55°$", "$cos 35°$", "$sin 55°$", "$tan 35°$", "$35°+55°=90°$ : le sinus de l'un est le cosinus de l'autre."],
    ["$tan 25° * tan 65°$ est égal à :", "$1$", "$tan 90°$", "$0$", "$2$", "Les angles sont complémentaires : leurs tangentes sont inverses."],
    ["$sin 60°$ est égal à :", "$frac{sqrt{3}}{2}$", "$frac{1}{2}$", "$frac{sqrt{2}}{2}$", "$sqrt{3}$", "Valeur remarquable à retenir ; $frac{1}{2}$ est $sin 30°$."]] });

CH.push({ id: 7, s: 1, d: "geo", t: "Angles inscrits et angles au centre", ar: "الزوايا المحيطية والزوايا المركزية", fig: "cercle",
  arx: "الزاوية المركزية ضعف الزاوية المحيطية اللي كتحصر معاها نفس القوس. وجوج زوايا محيطية كيحصرو نفس القوس متقايستان.",
  pts: [
    "**Angle inscrit** : son sommet est sur le cercle et ses côtés coupent le cercle.",
    "**Angle au centre** : son sommet est le centre du cercle.",
    "Un angle inscrit mesure **la moitié** de l'angle au centre qui intercepte le même arc : $ang{BAC}=frac{1}{2}ang{BOC}$.",
    "Deux angles inscrits qui interceptent **le même arc** ont la même mesure.",
    "Si $[BC]$ est un diamètre et $A$ un point du cercle, alors $ang{BAC}=90°$."],
  ex: { q: "Dans un cercle de centre $O$, $ang{BAC}=35°$. Calculer $ang{BOC}$ (même arc $BC$).", s: ["$ang{BAC}$ est inscrit et $ang{BOC}$ est l'angle au centre associé.", "$ang{BOC}=2 * 35°=70°$"] },
  trap: "Avant d'écrire l'égalité, vérifie que les deux angles interceptent bien le même arc.",
  q: [
    ["Un angle au centre mesure $110°$. L'angle inscrit qui intercepte le même arc mesure :", "$55°$", "$110°$", "$220°$", "$70°$", "L'angle inscrit est la moitié de l'angle au centre."],
    ["Un angle inscrit mesure $42°$. L'angle au centre associé mesure :", "$84°$", "$21°$", "$42°$", "$138°$", "On multiplie par 2."],
    ["Où se trouve le sommet d'un angle inscrit ?", "Sur le cercle", "Au centre du cercle", "À l'extérieur du cercle", "N'importe où", "C'est la définition ; au centre, c'est un angle au centre."],
    ["Deux angles inscrits interceptent le même arc. Ils sont :", "de même mesure", "complémentaires", "supplémentaires", "l'un le double de l'autre", "Chacun vaut la moitié du même angle au centre."],
    ["$[BC]$ est un diamètre et $A$ est sur le cercle. $ang{BAC}=$", "$90°$", "$180°$", "$45°$", "$60°$", "L'angle au centre est plat ($180°$), sa moitié est $90°$."],
    ["$[BC]$ est un diamètre, $A$ est sur le cercle et $ang{ABC}=30°$. Alors $ang{ACB}=$", "$60°$", "$30°$", "$90°$", "$150°$", "$ABC$ est rectangle en $A$ : $90°-30°=60°$."],
    ["$OBC$ est équilatéral, $O$ est le centre. $A$ est sur le grand arc $BC$. $ang{BAC}=$", "$30°$", "$60°$", "$120°$", "$90°$", "$ang{BOC}=60°$, donc l'angle inscrit vaut $30°$."],
    ["$ang{BOC}=80°$ avec $OB=OC$. Alors $ang{OBC}=$", "$50°$", "$40°$", "$80°$", "$100°$", "$OBC$ est isocèle : $(180°-80°):2=50°$."]] });

CH.push({ id: 8, s: 1, d: "geo", t: "Triangles isométriques et semblables", ar: "المثلثات المتقايسة والمثلثات المتشابهة", fig: "sembl",
  arx: "متقايسة = نفس الأضلاع ونفس الزوايا. متشابهة = نفس الزوايا والأضلاع متناسبة. جوج زوايا متقايسة كافية للتشابه.",
  pts: [
    "**Isométriques** : superposables, donc côtés et angles égaux deux à deux.",
    "Trois cas d'isométrie : **3 côtés** égaux ; **1 angle entre 2 côtés** égaux ; **1 côté entre 2 angles** égaux.",
    "**Semblables** : angles égaux deux à deux et côtés proportionnels.",
    "Trois cas de similitude : **2 angles** égaux ; **1 angle égal entre 2 côtés proportionnels** ; **3 côtés proportionnels**.",
    "Deux triangles isométriques sont toujours semblables (rapport 1) ; l'inverse est faux."],
  ex: { q: "$ABC$ est rectangle en $A$ et $H$ est le pied de la hauteur issue de $A$. Montrer que $ABC$ et $HBA$ sont semblables.", s: ["$ang{BAC}=ang{BHA}=90°$", "$ang{ABC}=ang{HBA}$ (angle commun)", "Deux angles égaux : les triangles sont semblables."] },
  trap: "Trois angles égaux ne prouvent pas que les triangles sont isométriques : ils peuvent avoir des tailles différentes.",
  q: [
    ["Deux triangles ont leurs trois angles égaux deux à deux. Ils sont forcément :", "semblables", "isométriques", "rectangles", "isocèles", "Mêmes angles : même forme, mais pas forcément la même taille."],
    ["Pour prouver que deux triangles sont semblables, il suffit de montrer :", "deux angles égaux deux à deux", "un angle égal", "un côté égal", "deux côtés égaux deux à deux", "Le troisième angle suit, car la somme vaut $180°$."],
    ["Lequel n'est PAS un cas d'isométrie ?", "Trois angles égaux", "Trois côtés égaux", "Un angle entre deux côtés égaux", "Un côté entre deux angles égaux", "Trois angles égaux donnent seulement des triangles semblables."],
    ["Triangles de côtés $3,4,5$ et $6,8,10$. Ils sont :", "semblables", "isométriques", "ni l'un ni l'autre", "équilatéraux", "Les côtés sont proportionnels : le rapport est $2$."],
    ["$ABC$ et $DEF$ sont semblables, $frac{DE}{AB}=3$ et $BC=5$. Alors $EF=$", "$15$", "$8$", "$5$", "$frac{5}{3}$", "$[EF]$ correspond à $[BC]$ : $EF=3 * 5$."],
    ["$ABCD$ est un parallélogramme de centre $O$. $OAB$ et $OCD$ sont :", "isométriques", "semblables mais pas isométriques", "toujours rectangles", "sans relation", "$OA=OC$, $OB=OD$ et $ang{AOB}=ang{COD}$ : un angle entre deux côtés."],
    ["Deux triangles isométriques sont-ils semblables ?", "Oui, toujours", "Non, jamais", "Seulement s'ils sont rectangles", "Seulement s'ils sont isocèles", "Le rapport de similitude est alors $1$."],
    ["Un triangle a des angles de $50°$ et $60°$, un autre de $60°$ et $70°$. Ils sont :", "semblables", "isométriques", "ni l'un ni l'autre", "rectangles", "Le troisième angle du premier est $70°$ et celui du second est $50°$."]] });
