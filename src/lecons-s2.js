/* Leçons du semestre 2 (examen régional). Même format que lecons-s1.js */
CH.push({ id: 9, s: 2, d: "alg", t: "Équations et inéquations", ar: "المعادلات والمتراجحات",
  arx: "المعادلة: كنجمعو x فطرف والأعداد فالطرف الآخر. فالمتراجحة نفس الشي، ولكن إلا قسمنا على عدد سالب كنقلبو الرمز.",
  pts: [
    "**Équation $ax+b=0$** ($a$ non nul) : une seule solution, $x=-frac{b}{a}$.",
    "**Équation produit** : $A * B=0$ équivaut à $A=0$ ou $B=0$.",
    "**Équation $x^2=a$** : deux solutions $sqrt{a}$ et $-sqrt{a}$ si $a>0$ ; une seule, $0$, si $a=0$ ; aucune si $a<0$.",
    "**Inéquation** : mêmes étapes, mais le sens **change** si on multiplie ou divise par un nombre négatif.",
    "**Problème** : choisir l'inconnue, mettre en équation, résoudre, vérifier, conclure par une phrase."],
  ex: { q: "Résoudre $5-3x <= 11$.", s: ["$-3x <= 11-5$, donc $-3x <= 6$", "On divise par $-3$ : le sens change, $x >= -2$.", "Les solutions sont tous les réels supérieurs ou égaux à $-2$."] },
  trap: "$x^2=9$ a deux solutions : $3$ et $-3$. Oublier $-3$ fait perdre des points.",
  q: [
    ["La solution de $4x-3=2x+7$ est :", "$5$", "$2$", "$frac{5}{3}$", "$-5$", "$2x=10$ donc $x=5$."],
    ["Les solutions de $(x-2)(3x+6)=0$ sont :", "$2$ et $-2$", "$2$ et $2$", "$-2$ et $-6$", "$2$ et $-6$", "$x-2=0$ ou $3x+6=0$, donc $x=2$ ou $x=-2$."],
    ["Les solutions de $x^2=25$ sont :", "$5$ et $-5$", "$5$ seulement", "$12,5$", "aucune", "$25>0$ : deux solutions opposées."],
    ["Combien de solutions réelles a $x^2=-4$ ?", "$0$", "$1$", "$2$", "Une infinité", "Un carré n'est jamais négatif."],
    ["Les solutions de $-2x>8$ sont :", "$x<-4$", "$x>-4$", "$x<4$", "$x>10$", "Diviser par $-2$ change le sens."],
    ["Lequel est solution de $3x+1 <= 7$ ?", "$2$", "$3$", "$2,5$", "$7$", "$x <= 2$, et $2$ est inclus."],
    ["Le triple d'un nombre augmenté de 4 vaut 19. L'équation est :", "$3x+4=19$", "$3(x+4)=19$", "$x^3+4=19$", "$4x+3=19$", "Le triple de $x$ est $3x$, puis on ajoute 4."],
    ["Pour résoudre $x^2-3x=0$, on :", "factorise : $x(x-3)=0$", "divise par $x$ : $x=3$", "écrit $x^2=3$", "remplace $x$ par $0$ seulement", "Diviser par $x$ ferait perdre la solution $0$."]] });

CH.push({ id: 10, s: 2, d: "geo", t: "Vecteurs et translation", ar: "المتجهات والإزاحة", fig: "vect",
  arx: "المتجهة عندها اتجاه ومنحى ومنظم (طول). علاقة شال كتجمع المتجهات: نهاية الأولى هي بداية الثانية.",
  pts: [
    "Un vecteur $vec{AB}$ a une **direction**, un **sens** et une **norme** ($AB$).",
    "$vec{AB}=vec{DC}$ équivaut à : $ABCD$ est un **parallélogramme**.",
    "**Relation de Chasles** : $vec{AB}+vec{BC}=vec{AC}$. Et $vec{BA}=-vec{AB}$.",
    "$I$ est le milieu de $[AB]$ équivaut à $vec{AI}=vec{IB}$.",
    "**Translation** de vecteur $vec{AB}$ : $M'$ est l'image de $M$ quand $vec{MM'}=vec{AB}$. Elle conserve longueurs, angles, milieux, parallélisme et aires."],
  ex: { q: "$ABCD$ est un parallélogramme. Simplifier $vec{AB}+vec{AD}$.", s: ["$vec{AD}=vec{BC}$ car $ABCD$ est un parallélogramme.", "$vec{AB}+vec{BC}=vec{AC}$ (Chasles)."] },
  trap: "Attention à l'ordre des lettres : $ABCD$ parallélogramme donne $vec{AB}=vec{DC}$, pas $vec{AB}=vec{CD}$.",
  q: [
    ["$vec{AB}+vec{BC}$ est égal à :", "$vec{AC}$", "$vec{CA}$", "$vec{BB}$", "$2vec{AB}$", "Relation de Chasles : la lettre $B$ disparaît."],
    ["$ABCD$ est un parallélogramme. Alors :", "$vec{AB}=vec{DC}$", "$vec{AB}=vec{CD}$", "$vec{AC}=vec{BD}$", "$vec{AD}=vec{CB}$", "Même direction, même sens, même longueur."],
    ["$I$ est le milieu de $[AB]$. Quelle égalité est fausse ?", "$vec{IA}=vec{IB}$", "$vec{AI}=vec{IB}$", "$vec{AB}=2vec{AI}$", "$vec{IA}+vec{IB}=vec{0}$", "$vec{IA}$ et $vec{IB}$ ont des sens contraires."],
    ["Deux vecteurs sont égaux s'ils ont :", "même direction, même sens et même norme", "même norme seulement", "même direction seulement", "la même origine", "Il faut les trois conditions."],
    ["$vec{MN}-vec{MP}$ est égal à :", "$vec{PN}$", "$vec{NP}$", "$vec{MN}$", "$vec{0}$", "$-vec{MP}=vec{PM}$, puis $vec{PM}+vec{MN}=vec{PN}$."],
    ["L'image d'un cercle de rayon 3 par une translation est :", "un cercle de rayon 3", "un cercle de rayon 6", "une droite", "le même cercle, toujours", "La translation conserve les longueurs ; seul le centre se déplace."],
    ["L'image d'une droite par une translation est :", "une droite parallèle", "une droite perpendiculaire", "un segment", "un cercle", "La direction est conservée."],
    ["$M'$ est l'image de $M$ par la translation de vecteur $vec{AB}$. Alors :", "$ABM'M$ est un parallélogramme", "$ABMM'$ est un parallélogramme", "$M'$ est le milieu de $[AB]$", "$vec{MM'}=vec{BA}$", "$vec{MM'}=vec{AB}$ signifie que $ABM'M$ est un parallélogramme."]] });

CH.push({ id: 11, s: 2, d: "geo", t: "Repère dans le plan", ar: "المعلم في المستوى", fig: "repere",
  arx: "باش نحسبو إحداثيات المتجهة: إحداثيات النهاية ناقص إحداثيات البداية. والمسافة كتجي من مبرهنة فيثاغورس.",
  pts: [
    "Coordonnées d'un vecteur : $vec{AB}(x_B-x_A ; y_B-y_A)$, **arrivée moins départ**.",
    "Milieu $I$ de $[AB]$ : $x_I=frac{x_A+x_B}{2}$ et $y_I=frac{y_A+y_B}{2}$.",
    "**Distance** (repère orthonormé) : $AB=sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.",
    "Deux vecteurs sont égaux quand ils ont les mêmes coordonnées.",
    "On additionne les vecteurs coordonnée par coordonnée."],
  ex: { q: "$A(1;2)$ et $B(4;6)$. Calculer $AB$ et le milieu $I$.", s: ["$vec{AB}(3;4)$", "$AB=sqrt{3^2+4^2}=sqrt{25}=5$", "$I(frac{5}{2};4)$"] },
  trap: "Pour le milieu on additionne ; pour le vecteur on soustrait. Ne mélange pas les deux formules.",
  q: [
    ["$A(2;5)$ et $B(6;3)$. $vec{AB}$ a pour coordonnées :", "$(4;-2)$", "$(-4;2)$", "$(8;8)$", "$(4;2)$", "$6-2=4$ et $3-5=-2$."],
    ["$A(-1;4)$ et $B(5;2)$. Le milieu de $[AB]$ est :", "$(2;3)$", "$(3;-1)$", "$(4;6)$", "$(3;3)$", "$frac{-1+5}{2}=2$ et $frac{4+2}{2}=3$."],
    ["$A(0;0)$ et $B(6;8)$. $AB=$", "$10$", "$14$", "$100$", "$sqrt{14}$", "$sqrt{36+64}=sqrt{100}=10$."],
    ["Un point de l'axe des abscisses a :", "une ordonnée nulle", "une abscisse nulle", "deux coordonnées égales", "deux coordonnées nulles", "Il est de la forme $(x;0)$."],
    ["$vec{u}(3;-1)$ et $vec{v}(2;4)$. $vec{u}+vec{v}$ a pour coordonnées :", "$(5;3)$", "$(1;-5)$", "$(6;-4)$", "$(5;5)$", "$3+2=5$ et $-1+4=3$."],
    ["$A(1;1)$ et $I(3;2)$ est le milieu de $[AB]$. Alors $B$ est :", "$(5;3)$", "$(2;1,5)$", "$(4;3)$", "$(6;4)$", "$x_B=2 * 3-1=5$ et $y_B=2 * 2-1=3$."],
    ["$vec{AB}(3;2)$ et $vec{DC}(3;2)$ ($A$, $B$, $C$ non alignés). $ABCD$ est :", "un parallélogramme", "toujours un carré", "un triangle", "toujours un losange", "$vec{AB}=vec{DC}$ : c'est la définition vectorielle."],
    ["$A(2;-1)$ et $B(2;5)$. $AB=$", "$6$", "$4$", "$36$", "$sqrt{20}$", "Même abscisse : $5-(-1)=6$."]] });

CH.push({ id: 12, s: 2, d: "fon", t: "Équation d'une droite", ar: "معادلة مستقيم", lab: true,
  arx: "m هو المعامل الموجه (الميل)، وp هو الأرتوب عند الأصل. متوازيان: نفس الميل. متعامدان: جداء الميلين كيساوي ناقص واحد.",
  pts: [
    "Équation réduite : **$y=mx+p$**, où $m$ est le coefficient directeur et $p$ l'ordonnée à l'origine.",
    "$m=frac{y_B-y_A}{x_B-x_A}$ (avec $x_A$ différent de $x_B$).",
    "Une droite parallèle à l'axe des ordonnées a pour équation $x=c$.",
    "**Parallèles** : $m=m'$.",
    "**Perpendiculaires** (repère orthonormé) : $m * m'=-1$."],
  ex: { q: "Équation de $(AB)$ avec $A(1;5)$ et $B(3;9)$.", s: ["$m=frac{9-5}{3-1}=2$, donc $y=2x+p$.", "$A$ est sur la droite : $5=2 * 1+p$, donc $p=3$.", "$(AB)$ : $y=2x+3$. Vérification avec $B$ : $2 * 3+3=9$."] },
  trap: "Pour la perpendiculaire, on change le signe ET on prend l'inverse : la pente $2$ donne $-frac{1}{2}$.",
  q: [
    ["Le coefficient directeur de $y=-3x+4$ est :", "$-3$", "$4$", "$3$", "$-3x$", "C'est le nombre qui multiplie $x$."],
    ["$A(1;2)$ et $B(3;8)$. Le coefficient directeur de $(AB)$ est :", "$3$", "$frac{1}{3}$", "$6$", "$2$", "$frac{8-2}{3-1}=3$."],
    ["Quel point est sur la droite $y=2x-1$ ?", "$(3;5)$", "$(5;3)$", "$(0;1)$", "$(1;3)$", "$2 * 3-1=5$."],
    ["Une droite parallèle à $y=4x+1$ est :", "$y=4x-7$", "$y=-4x+1$", "$y=-frac{1}{4}x$", "$y=x+4$", "Même coefficient directeur."],
    ["Une droite perpendiculaire à $y=2x+3$ a pour coefficient directeur :", "$-frac{1}{2}$", "$frac{1}{2}$", "$-2$", "$2$", "$2 * (-frac{1}{2})=-1$."],
    ["La droite $y=5x-2$ coupe l'axe des ordonnées en :", "$(0;-2)$", "$(-2;0)$", "$(0;5)$", "$(5;0)$", "On prend $x=0$ : $y=-2$."],
    ["La droite passant par $(3;1)$ et $(3;7)$ a pour équation :", "$x=3$", "$y=3$", "$y=3x$", "$y=x+3$", "Même abscisse : elle est parallèle à l'axe des ordonnées."],
    ["Les droites $y=frac{1}{3}x+2$ et $y=-3x+5$ sont :", "perpendiculaires", "parallèles", "confondues", "sécantes mais pas perpendiculaires", "$frac{1}{3} * (-3)=-1$."]] });

CH.push({ id: 13, s: 2, d: "alg", t: "Système de deux équations", ar: "نظمة معادلتين",
  arx: "الحل هو زوج (x ; y) كيحقق المعادلتين بجوج. عندنا التعويض، التآلفية الخطية، والطريقة المبيانية (نقطة التقاطع).",
  pts: [
    "La solution est un **couple** $(x;y)$ qui vérifie les deux équations à la fois.",
    "**Substitution** : on exprime une inconnue avec l'autre, puis on remplace.",
    "**Combinaison linéaire** : on multiplie les équations pour éliminer une inconnue en additionnant.",
    "**Méthode graphique** : la solution est le point d'intersection des deux droites.",
    "Dans un problème : une équation par information (souvent une pour le nombre, une pour le prix)."],
  ex: { q: "Résoudre $x+y=10$ et $2x+3y=24$.", s: ["$x=10-y$", "$2(10-y)+3y=24$, donc $20+y=24$ et $y=4$.", "$x=10-4=6$. La solution est $(6;4)$."] },
  trap: "Vérifie toujours le couple dans les DEUX équations avant de conclure.",
  q: [
    ["Quel couple est solution de $x+y=7$ et $x-y=1$ ?", "$(4;3)$", "$(3;4)$", "$(5;2)$", "$(6;1)$", "$4+3=7$ et $4-3=1$."],
    ["Dans $y=2x$ et $x+y=12$, la substitution donne :", "$3x=12$", "$2x=12$", "$x+2=12$", "$2x+y=12$", "On remplace $y$ par $2x$ : $x+2x=12$."],
    ["Pour éliminer $y$ dans $3x+2y=8$ et $x-2y=0$, on :", "additionne les équations", "soustrait les équations", "multiplie la 1re par 3", "divise par $y$", "$2y$ et $-2y$ s'annulent."],
    ["Graphiquement, la solution d'un système est :", "le point d'intersection des droites", "l'ordonnée à l'origine", "le milieu d'un segment", "le coefficient directeur", "Ce point vérifie les deux équations."],
    ["Deux droites parallèles et distinctes donnent un système :", "sans solution", "à une solution", "à deux solutions", "à une infinité de solutions", "Elles n'ont aucun point commun."],
    ["La solution de $2x+y=11$ et $x+y=7$ est :", "$(4;3)$", "$(3;4)$", "$(5;1)$", "$(4;4)$", "En soustrayant : $x=4$, puis $y=3$."],
    ["8 billets de 20 DH et de 50 DH font 250 DH. Combien de billets de 50 DH ?", "$3$", "$5$", "$4$", "$2$", "$x+y=8$ et $20x+50y=250$ : $30y=90$."],
    ["3 cahiers et 2 stylos coûtent 19 DH. L'équation est :", "$3x+2y=19$", "$x+y=19$", "$5xy=19$", "$2x+3y=19$", "$x$ : prix d'un cahier, $y$ : prix d'un stylo."]] });

CH.push({ id: 14, s: 2, d: "fon", t: "Fonctions linéaires et affines", ar: "الدوال الخطية والتآلفية", lab: true,
  arx: "الدالة الخطية f(x)=ax: التمثيل ديالها كيدوز من أصل المعلم. الدالة التآلفية f(x)=ax+b: كيقطع محور الأراتيب فـ b.",
  pts: [
    "**Fonction linéaire** : $f(x)=ax$. Sa représentation est une droite qui passe par **l'origine**.",
    "**Fonction affine** : $f(x)=ax+b$. Sa représentation est la droite d'équation $y=ax+b$.",
    "$f(x)$ est l'**image** de $x$ ; $x$ est l'**antécédent**.",
    "Coefficient : $a=frac{f(x_2)-f(x_1)}{x_2-x_1}$ ; et $b=f(0)$.",
    "Une situation de proportionnalité se traduit par une fonction linéaire."],
  ex: { q: "$f$ est affine, $f(1)=5$ et $f(3)=9$. Déterminer $f(x)$.", s: ["$a=frac{9-5}{3-1}=2$", "$f(1)=2+b=5$, donc $b=3$.", "$f(x)=2x+3$"] },
  trap: "« Image de 3 » : on remplace $x$ par 3. « Nombre dont l'image est 3 » : on résout $f(x)=3$.",
  q: [
    ["$f(x)=-2x+5$. L'image de $3$ est :", "$-1$", "$11$", "$1$", "$6$", "$-2 * 3+5=-1$."],
    ["$f(x)=3x-6$. Le nombre dont l'image est $0$ est :", "$2$", "$-6$", "$-2$", "$0$", "$3x-6=0$ donne $x=2$."],
    ["Laquelle est une fonction linéaire ?", "$f(x)=-frac{2}{3}x$", "$f(x)=2x+1$", "$f(x)=x^2$", "$f(x)=x-3$", "Elle est de la forme $ax$."],
    ["$f$ est linéaire et $f(4)=10$. Son coefficient est :", "$2,5$", "$6$", "$40$", "$0,4$", "$a=frac{10}{4}$."],
    ["La représentation d'une fonction linéaire passe toujours par :", "l'origine du repère", "le point $(1;1)$", "le point $(0;1)$", "aucun point fixe", "$f(0)=a * 0=0$."],
    ["$g$ est affine, $g(0)=4$ et $g(2)=10$. Alors $g(x)=$", "$3x+4$", "$4x+3$", "$5x$", "$6x+4$", "$b=g(0)=4$ et $a=frac{10-4}{2}=3$."],
    ["$A(2;7)$ est-il sur la droite de $f(x)=3x+1$ ?", "Oui, car $f(2)=7$", "Non, car $f(7)=22$", "Oui, car $2+7=9$", "Non, car $f(2)=6$", "$3 * 2+1=7$ : l'ordonnée de $A$ est bien $f(2)$."],
    ["Un abonnement coûte 30 DH plus 5 DH par séance. Le prix de $x$ séances est :", "$5x+30$", "$30x+5$", "$35x$", "$5x-30$", "La partie fixe est $b=30$, la partie variable est $5x$."]] });

CH.push({ id: 15, s: 2, d: "fon", t: "Statistiques", ar: "الإحصاء", fig: "stat",
  arx: "المنوال: القيمة اللي عندها أكبر حصيص. الوسيط: كيقسم السلسلة لنصفين. المعدل الحسابي: المجموع على الحصيص الإجمالي.",
  pts: [
    "**Effectif cumulé** : somme des effectifs des valeurs inférieures ou égales à la valeur.",
    "**Fréquence** = effectif ÷ effectif total.",
    "**Mode** : valeur (ou classe) qui a le plus grand effectif.",
    "**Moyenne** : $m=frac{n_1x_1+n_2x_2+...}{N}$. Pour des classes, on utilise les centres.",
    "**Médiane** : plus petite valeur dont l'effectif cumulé est supérieur ou égal à $frac{N}{2}$."],
  ex: { q: "Notes : 8 (3 élèves), 12 (5 élèves), 15 (2 élèves). Calculer la moyenne.", s: ["$N=3+5+2=10$", "$3 * 8+5 * 12+2 * 15=24+60+30=114$", "$m=frac{114}{10}=11,4$"] },
  trap: "Le mode est une VALEUR (la note 12), pas l'effectif (5).",
  q: [
    ["Pointures : 38 (4 fois), 39 (9 fois), 40 (6 fois). Le mode est :", "$39$", "$9$", "$40$", "$38$", "C'est la valeur dont l'effectif est le plus grand."],
    ["La moyenne de $10$, $12$, $14$ et $16$ est :", "$13$", "$12$", "$14$", "$52$", "$frac{52}{4}=13$."],
    ["Valeur 5 (2 fois) et valeur 10 (3 fois). La moyenne est :", "$8$", "$7,5$", "$40$", "$3$", "$frac{2 * 5+3 * 10}{5}=frac{40}{5}$."],
    ["Dans une classe de 40 élèves, 10 viennent à vélo. La fréquence est :", "$0,25$", "$4$", "$10$", "$0,4$", "$frac{10}{40}=0,25$, soit $25%$."],
    ["Le centre de la classe $[10;20[$ est :", "$15$", "$10$", "$20$", "$30$", "$frac{10+20}{2}=15$."],
    ["Série ordonnée : $3$ ; $5$ ; $8$ ; $9$ ; $20$. La médiane est :", "$8$", "$9$", "$5$", "$20$", "Il y a deux valeurs avant et deux valeurs après."],
    ["Valeurs 1, 2, 3 d'effectifs 4, 6, 10. L'effectif cumulé de la valeur 2 est :", "$10$", "$6$", "$20$", "$2$", "$4+6=10$."],
    ["Valeurs 1, 2, 3 d'effectifs 4, 7, 9 ($N=20$). La médiane est :", "$2$", "$3$", "$10$", "$1$", "Les effectifs cumulés sont 4, 11, 20 ; $11$ est le premier à atteindre $10$."]] });

CH.push({ id: 16, s: 2, d: "geo", t: "Géométrie dans l'espace", ar: "الهندسة الفضائية", fig: "pyra",
  arx: "الحجم فالتكبير أو التصغير كيتضرب فـ k³، والمساحة فـ k²، والطول فـ k. وللبرهان على تعامد مستقيم ومستوى، خاصنا جوج مستقيمات متقاطعة فالمستوى.",
  pts: [
    "Une droite est **perpendiculaire à un plan** si elle est perpendiculaire à deux droites sécantes de ce plan ; elle l'est alors à toutes les droites du plan.",
    "Pythagore s'utilise dans un triangle de l'espace, par exemple pour une diagonale ou une arête.",
    "Volumes : pavé $V=L * l * h$ ; prisme et cylindre $V=B * h$ ; pyramide et cône $V=frac{1}{3} * B * h$.",
    "**Agrandissement ou réduction de rapport $k$** : longueurs $* k$, aires $* k^2$, volumes $* k^3$.",
    "$k>1$ : agrandissement ; $0<k<1$ : réduction."],
  ex: { q: "Une pyramide de volume $54$ cm³ est réduite avec $k=frac{1}{3}$. Calculer le nouveau volume.", s: ["$V'=k^3 * V$", "$k^3=frac{1}{27}$", "$V'=frac{54}{27}=2$ cm³"] },
  trap: "Pour un volume, on multiplie par $k^3$ et non par $k$.",
  q: [
    ["Une pyramide a une base d'aire $30$ cm² et une hauteur de $7$ cm. Son volume est :", "$70$ cm³", "$210$ cm³", "$105$ cm³", "$37$ cm³", "$frac{1}{3} * 30 * 7=70$."],
    ["Un agrandissement de rapport $3$ multiplie les volumes par :", "$27$", "$3$", "$9$", "$6$", "$3^3=27$."],
    ["Un agrandissement de rapport $2$ multiplie les aires par :", "$4$", "$2$", "$8$", "$6$", "$2^2=4$."],
    ["Pour prouver qu'une droite est perpendiculaire à un plan, il faut :", "deux droites sécantes du plan perpendiculaires à elle", "une droite du plan perpendiculaire à elle", "deux droites parallèles du plan", "un point du plan", "Une seule droite, ou deux parallèles, ne suffisent pas."],
    ["Un pavé droit a pour dimensions $3$, $4$ et $12$. Sa grande diagonale mesure :", "$13$", "$19$", "$5$", "$sqrt{19}$", "$sqrt{9+16+144}=sqrt{169}=13$."],
    ["Un volume passe de $80$ cm³ à $10$ cm³. Le rapport de réduction est :", "$frac{1}{2}$", "$frac{1}{8}$", "$frac{1}{4}$", "$2$", "$k^3=frac{10}{80}=frac{1}{8}$, donc $k=frac{1}{2}$."],
    ["$ABCDEFGH$ est un cube d'arête $4$ cm. Son volume est :", "$64$ cm³", "$16$ cm³", "$96$ cm³", "$12$ cm³", "$4^3=64$."],
    ["$(SA)$ est perpendiculaire au plan $(ABC)$. Le triangle $SAB$ est :", "rectangle en $A$", "rectangle en $B$", "rectangle en $S$", "équilatéral", "$(SA)$ est perpendiculaire à toute droite du plan, donc à $(AB)$."]] });
