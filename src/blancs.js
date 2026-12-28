/* Examens blancs originaux, au format officiel (2 h, /20).
   ex : [titre, points, énoncé[], corrigé[]] */
var BLANCS = [
{ id: "l1", type: "Local", t: "Examen blanc local n° 1", prog: "Chapitres 1 à 8", ex: [
  ["Calcul numérique et littéral", 5, [
    "1) Calculer et simplifier : $A=sqrt{50}+3sqrt{8}-sqrt{32}$ et $B=(sqrt{7}-2)(sqrt{7}+2)$. (2 pts)",
    "2) Rendre rationnel le dénominateur de $C=frac{6}{sqrt{5}-1}$. (1 pt)",
    "3) $E=(2x+3)^2-25$. Développer puis factoriser $E$. (1,5 pt)",
    "4) Donner l'écriture scientifique de $D=0,00052 * 10^7$. (0,5 pt)"], [
    "1) $A=5sqrt{2}+6sqrt{2}-4sqrt{2}=7sqrt{2}$ ; $B=7-4=3$.",
    "2) $C=frac{6(sqrt{5}+1)}{5-1}=frac{3(sqrt{5}+1)}{2}$.",
    "3) $E=4x^2+12x+9-25=4x^2+12x-16$. Et $E=(2x+3-5)(2x+3+5)=(2x-2)(2x+8)=4(x-1)(x+4)$.",
    "4) $D=5,2 * 10^{-4} * 10^7=5,2 * 10^3$."]],
  ["Ordre", 3, [
    "1) Comparer $3sqrt{5}$ et $7$. (1 pt)",
    "2) $2 <= x <= 3$ et $-4 <= y <= -1$. Encadrer $x+y$, $x-y$ et $xy$. (2 pts)"], [
    "1) $(3sqrt{5})^2=45$ et $7^2=49$. Les deux nombres sont positifs et $45<49$, donc $3sqrt{5}<7$.",
    "2) $-2 <= x+y <= 2$. Comme $1 <= -y <= 4$, on a $3 <= x-y <= 7$. Puis $2 <= x * (-y) <= 12$, donc $-12 <= xy <= -2$."]],
  ["Thalès", 3, [
    "$ABC$ est un triangle : $AB=6$ cm, $AC=9$ cm, $BC=12$ cm. $M$ est sur $[AB]$ avec $AM=2$ cm. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.",
    "1) Calculer $AN$ et $MN$. (1,5 pt)",
    "2) $P$ est sur $[BC]$ avec $BP=8$ cm. Montrer que $(MP)//(AC)$. (1,5 pt)"], [
    "1) $(MN)//(BC)$, donc $frac{AM}{AB}=frac{AN}{AC}=frac{MN}{BC}=frac{1}{3}$. $AN=3$ cm et $MN=4$ cm.",
    "2) $BM=6-2=4$ cm. $frac{BM}{BA}=frac{4}{6}=frac{2}{3}$ et $frac{BP}{BC}=frac{8}{12}=frac{2}{3}$. Les points $B,M,A$ et $B,P,C$ sont alignés dans le même ordre : d'après la réciproque de Thalès, $(MP)//(AC)$."]],
  ["Pythagore et trigonométrie", 5, [
    "$ABC$ est un triangle : $AB=5$, $AC=12$, $BC=13$.",
    "1) Montrer que $ABC$ est rectangle en $A$. (1 pt)",
    "2) Calculer $cos ang{ABC}$, $sin ang{ABC}$ et $tan ang{ABC}$. (1,5 pt)",
    "3) $H$ est le projeté orthogonal de $A$ sur $(BC)$. Calculer $AH$. (1 pt)",
    "4) $a$ est un angle aigu avec $cos a=frac{3}{5}$. Calculer $sin a$ et $tan a$. (1 pt)",
    "5) Calculer $cos^2 25°+cos^2 65°$. (0,5 pt)"], [
    "1) $BC^2=169$ et $AB^2+AC^2=25+144=169$. D'après la réciproque de Pythagore, $ABC$ est rectangle en $A$.",
    "2) $cos ang{ABC}=frac{5}{13}$ ; $sin ang{ABC}=frac{12}{13}$ ; $tan ang{ABC}=frac{12}{5}$.",
    "3) L'aire de $ABC$ s'écrit $frac{AB * AC}{2}=frac{BC * AH}{2}$, donc $AH=frac{5 * 12}{13}=frac{60}{13}$.",
    "4) $sin^2 a=1-frac{9}{25}=frac{16}{25}$ et $sin a>0$, donc $sin a=frac{4}{5}$ ; $tan a=frac{4}{3}$.",
    "5) $25°+65°=90°$ donc $cos 65°=sin 25°$. La somme vaut $1$."]],
  ["Angles et triangles semblables", 4, [
    "$A$, $B$, $C$, $D$ sont quatre points d'un cercle de centre $O$, avec $A$ et $D$ sur le même grand arc $BC$ et $ang{BOC}=100°$. Les cordes $[AC]$ et $[BD]$ se coupent en $E$.",
    "1) Calculer $ang{BAC}$. (1 pt)",
    "2) En déduire $ang{BDC}$. (1 pt)",
    "3) Montrer que les triangles $EAB$ et $EDC$ sont semblables. (2 pts)"], [
    "1) $ang{BAC}$ est un angle inscrit associé à l'angle au centre $ang{BOC}$ : $ang{BAC}=50°$.",
    "2) $ang{BDC}$ et $ang{BAC}$ interceptent le même arc $BC$ : $ang{BDC}=50°$.",
    "3) $ang{EAB}=ang{EDC}=50°$ et $ang{AEB}=ang{DEC}$ (opposés par le sommet). Deux angles égaux : les triangles sont semblables."]]] },

{ id: "l2", type: "Local", t: "Examen blanc local n° 2", prog: "Chapitres 1 à 8", ex: [
  ["Calcul numérique et littéral", 6, [
    "1) Simplifier $A=2sqrt{27}-sqrt{12}+sqrt{75}$. (1 pt)",
    "2) Développer $(sqrt{5}+1)^2$ (1 pt), puis en déduire $sqrt{6+2sqrt{5}}$. (0,5 pt)",
    "3) Montrer que $C=frac{1}{sqrt{3}+sqrt{2}}+sqrt{2}$ est égal à $sqrt{3}$. (1 pt)",
    "4) Factoriser $G=9x^2-16$ (1 pt) et $H=(x+2)(3x-1)+x^2-4$. (1 pt)",
    "5) Écrire sous forme d'une puissance de 10 : $frac{10^{-3} * 10^8}{10^2}$. (0,5 pt)"], [
    "1) $A=6sqrt{3}-2sqrt{3}+5sqrt{3}=9sqrt{3}$.",
    "2) $(sqrt{5}+1)^2=5+2sqrt{5}+1=6+2sqrt{5}$. Comme $sqrt{5}+1>0$, $sqrt{6+2sqrt{5}}=sqrt{5}+1$.",
    "3) $frac{1}{sqrt{3}+sqrt{2}}=frac{sqrt{3}-sqrt{2}}{3-2}=sqrt{3}-sqrt{2}$, donc $C=sqrt{3}$.",
    "4) $G=(3x-4)(3x+4)$. $H=(x+2)(3x-1)+(x-2)(x+2)=(x+2)(3x-1+x-2)=(x+2)(4x-3)$.",
    "5) $10^{-3+8-2}=10^3$."]],
  ["Ordre", 2.5, [
    "1) $4 <= a <= 9$ et $2 <= b <= 5$. Encadrer $a-b$, $ab$ et $frac{a}{b}$. (1,5 pt)",
    "2) Encadrer $sqrt{a}+1$. (0,5 pt)",
    "3) Comparer $-2sqrt{3}$ et $-sqrt{13}$. (0,5 pt)"], [
    "1) $-5 <= -b <= -2$ donc $-1 <= a-b <= 7$. $8 <= ab <= 45$. $frac{1}{5} <= frac{1}{b} <= frac{1}{2}$ donc $frac{4}{5} <= frac{a}{b} <= frac{9}{2}$.",
    "2) $2 <= sqrt{a} <= 3$ donc $3 <= sqrt{a}+1 <= 4$.",
    "3) $(2sqrt{3})^2=12<13$ donc $2sqrt{3}<sqrt{13}$, et en prenant les opposés $-2sqrt{3}>-sqrt{13}$."]],
  ["Thalès", 3.5, [
    "$(AB)//(CD)$. Les droites $(AD)$ et $(BC)$ se coupent en $O$, situé entre les deux parallèles. $OA=3$, $OD=4,5$, $OB=4$ et $AB=5$.",
    "1) Calculer $OC$ et $CD$. (2 pts)",
    "2) $E$ est sur $[OD]$ avec $OE=1,5$ et $F$ est sur $[OC]$ avec $OF=2$. Montrer que $(EF)//(CD)$. (1,5 pt)"], [
    "1) D'après Thalès : $frac{OA}{OD}=frac{OB}{OC}=frac{AB}{CD}$ et $frac{3}{4,5}=frac{2}{3}$. Donc $OC=4 * frac{3}{2}=6$ et $CD=5 * frac{3}{2}=7,5$.",
    "2) $frac{OE}{OD}=frac{1,5}{4,5}=frac{1}{3}$ et $frac{OF}{OC}=frac{2}{6}=frac{1}{3}$. Les points $O,E,D$ et $O,F,C$ sont alignés dans le même ordre, donc $(EF)//(CD)$ (réciproque de Thalès)."]],
  ["Pythagore et trigonométrie", 4.5, [
    "$ABC$ est rectangle en $A$, $AB=6$ et $BC=10$. $H$ est le projeté orthogonal de $A$ sur $(BC)$.",
    "1) Montrer que $AC=8$. (1 pt)",
    "2) Calculer $cos ang{ABC}$, $sin ang{ABC}$ et $tan ang{ABC}$. (1,5 pt)",
    "3) Calculer $BH$. (1 pt)",
    "4) $x$ est un angle aigu. Simplifier $(cos x+sin x)^2-2cos x * sin x$. (1 pt)"], [
    "1) $AC^2=BC^2-AB^2=100-36=64$, donc $AC=8$.",
    "2) $cos ang{ABC}=frac{6}{10}=frac{3}{5}$ ; $sin ang{ABC}=frac{4}{5}$ ; $tan ang{ABC}=frac{4}{3}$.",
    "3) Dans le triangle $ABH$ rectangle en $H$ : $cos ang{ABH}=frac{BH}{AB}$, donc $BH=6 * frac{3}{5}=3,6$.",
    "4) $cos^2 x+2cos x * sin x+sin^2 x-2cos x * sin x=cos^2 x+sin^2 x=1$."]],
  ["Triangles isométriques", 3.5, [
    "$ABCD$ est un parallélogramme de centre $O$. Une droite passant par $O$ coupe $[AB]$ en $E$ et $[CD]$ en $F$.",
    "1) Montrer que $OAB$ et $OCD$ sont isométriques. (1,5 pt)",
    "2) Montrer que $OAE$ et $OCF$ sont isométriques. (1,5 pt)",
    "3) En déduire que $O$ est le milieu de $[EF]$. (0,5 pt)"], [
    "1) $OA=OC$ et $OB=OD$ (les diagonales se coupent en leur milieu), $ang{AOB}=ang{COD}$ (opposés par le sommet). Un angle entre deux côtés égaux : ils sont isométriques.",
    "2) $OA=OC$ ; $ang{AOE}=ang{COF}$ (opposés par le sommet) ; $ang{OAE}=ang{OCF}$ (alternes-internes, $(AB)//(CD)$). Un côté entre deux angles égaux : ils sont isométriques.",
    "3) Donc $OE=OF$. Comme $O$ est sur $[EF]$, c'est son milieu."]]] },

{ id: "r1", type: "Régional", t: "Examen blanc régional n° 1", prog: "Chapitres 9 à 16", ex: [
  ["Équations, inéquations, système", 5, [
    "1) Résoudre $3x-5=x+7$ (1 pt) et $(2x-1)(x+4)=0$ (1 pt).",
    "2) Résoudre $5x-2 <= 2x+7$. (1 pt)",
    "3) Résoudre le système $x+y=17$ et $2x+5y=52$. (1 pt)",
    "4) Une tirelire contient 17 pièces de 2 DH et de 5 DH, pour un total de 52 DH. Combien y a-t-il de pièces de chaque sorte ? (1 pt)"], [
    "1) $2x=12$ donc $x=6$. Pour le produit : $x=frac{1}{2}$ ou $x=-4$.",
    "2) $3x <= 9$ donc $x <= 3$ : les solutions sont les réels inférieurs ou égaux à $3$.",
    "3) $x=17-y$ ; $2(17-y)+5y=52$ ; $3y=18$ ; $y=6$ et $x=11$. Solution : $(11;6)$.",
    "4) $x$ : nombre de pièces de 2 DH, $y$ : de 5 DH. On retrouve le système précédent : 11 pièces de 2 DH et 6 pièces de 5 DH. Vérification : $22+30=52$."]],
  ["Statistiques", 2, [
    "Notes de 25 élèves : 8 (4 élèves), 10 (6), 12 (8), 15 (5), 18 (2).",
    "1) Donner le mode. (0,5 pt)",
    "2) Déterminer la médiane. (0,5 pt)",
    "3) Calculer la moyenne. (1 pt)"], [
    "1) Le plus grand effectif est 8 : le mode est $12$.",
    "2) Effectifs cumulés : 4, 10, 18, 23, 25. $frac{25}{2}=12,5$ et $18$ est le premier effectif cumulé qui dépasse : la médiane est $12$.",
    "3) $m=frac{32+60+96+75+36}{25}=frac{299}{25}=11,96$."]],
  ["Translation", 2, [
    "$ABCD$ est un parallélogramme, $I$ est le milieu de $[AB]$. $T$ est la translation de vecteur $vec{AD}$.",
    "1) Déterminer les images de $A$ et de $B$ par $T$. (1 pt)",
    "2) $J$ est l'image de $I$. Montrer que $J$ est le milieu de $[DC]$. (0,5 pt)",
    "3) Quelle est l'image du cercle de centre $A$ et de rayon 2 cm ? (0,5 pt)"], [
    "1) L'image de $A$ est $D$. Comme $vec{BC}=vec{AD}$, l'image de $B$ est $C$.",
    "2) La translation conserve le milieu : $I$ milieu de $[AB]$ donne $J$ milieu de $[DC]$.",
    "3) Le cercle de centre $D$ et de rayon 2 cm."]],
  ["Repère et droites", 4, [
    "Dans un repère orthonormé : $A(1;2)$, $B(5;4)$, $C(2;5)$.",
    "1) Déterminer les coordonnées de $vec{AB}$, la distance $AB$ et le milieu $M$ de $[AB]$. (1,5 pt)",
    "2) Déterminer l'équation réduite de $(AB)$. (1 pt)",
    "3) Déterminer l'équation de la médiatrice de $[AB]$. (1 pt)",
    "4) Montrer que $CA=CB$. (0,5 pt)"], [
    "1) $vec{AB}(4;2)$ ; $AB=sqrt{16+4}=2sqrt{5}$ ; $M(3;3)$.",
    "2) $m=frac{2}{4}=frac{1}{2}$ ; $2=frac{1}{2}+p$ donc $p=frac{3}{2}$. $(AB)$ : $y=frac{1}{2}x+frac{3}{2}$.",
    "3) Elle est perpendiculaire à $(AB)$ : pente $-2$. Elle passe par $M$ : $3=-6+p$, $p=9$. Équation : $y=-2x+9$.",
    "4) $-2 * 2+9=5$ : $C$ est sur la médiatrice de $[AB]$, donc $CA=CB$."]],
  ["Fonctions", 4, [
    "$f$ est linéaire avec $f(3)=-6$. $g$ est affine avec $g(1)=4$ et $g(4)=7$.",
    "1) Déterminer $f(x)$. (1 pt)",
    "2) Déterminer $g(x)$. (1 pt)",
    "3) Tracer les représentations de $f$ et $g$ dans un repère orthonormé. (1 pt)",
    "4) Déterminer par le calcul leur point d'intersection. (1 pt)"], [
    "1) $a=frac{-6}{3}=-2$ donc $f(x)=-2x$.",
    "2) $a=frac{7-4}{4-1}=1$ ; $4=1+b$ donc $b=3$. $g(x)=x+3$.",
    "3) $f$ : droite passant par $(0;0)$ et $(1;-2)$. $g$ : droite passant par $(0;3)$ et $(1;4)$.",
    "4) $-2x=x+3$ donne $x=-1$, puis $y=2$. Le point est $(-1;2)$."]],
  ["Espace", 3, [
    "$SABCD$ est une pyramide de base carrée $ABCD$ de côté $6$ cm. $(SA)$ est perpendiculaire au plan $(ABC)$ et $SA=8$ cm.",
    "1) Calculer $SB$. (1 pt)",
    "2) Calculer le volume de la pyramide. (1 pt)",
    "3) On la réduit avec le rapport $frac{1}{2}$. Calculer le volume obtenu. (1 pt)"], [
    "1) $(SA)$ est perpendiculaire à $(AB)$, donc $SAB$ est rectangle en $A$ : $SB=sqrt{64+36}=10$ cm.",
    "2) $V=frac{1}{3} * 36 * 8=96$ cm³.",
    "3) $V'=(frac{1}{2})^3 * 96=12$ cm³."]]] },

{ id: "r2", type: "Régional", t: "Examen blanc régional n° 2", prog: "Chapitres 9 à 16", ex: [
  ["Équations, inéquations, système", 5, [
    "1) Résoudre $2(x-3)=5x+9$ (1 pt) et $x^2-9=0$ (1 pt).",
    "2) Résoudre $frac{x-1}{2}>frac{x+2}{3}$. (1 pt)",
    "3) Résoudre le système $x+y=25$ et $3x+2y=65$. (1 pt)",
    "4) Au cinéma, 25 personnes paient 650 DH. Une place adulte coûte 30 DH et une place enfant 20 DH. Trouver le nombre d'adultes et d'enfants. (1 pt)"], [
    "1) $2x-6=5x+9$ ; $-3x=15$ ; $x=-5$. $x^2=9$ donne $x=3$ ou $x=-3$.",
    "2) On multiplie par $6$ : $3(x-1)>2(x+2)$ ; $3x-3>2x+4$ ; $x>7$.",
    "3) $2x+2y=50$ ; en soustrayant : $x=15$, puis $y=10$. Solution : $(15;10)$.",
    "4) $x+y=25$ et $30x+20y=650$, c'est-à-dire $3x+2y=65$. Il y a 15 adultes et 10 enfants."]],
  ["Statistiques", 2, [
    "Temps de trajet de 30 élèves, en minutes : $[0;10[$ : 5 ; $[10;20[$ : 12 ; $[20;30[$ : 8 ; $[30;40[$ : 5.",
    "1) Dresser le tableau des effectifs cumulés. (0,5 pt)",
    "2) Donner la classe modale. (0,5 pt)",
    "3) Calculer la moyenne, arrondie au dixième. (1 pt)"], [
    "1) Effectifs cumulés : 5 ; 17 ; 25 ; 30.",
    "2) La classe modale est $[10;20[$ (effectif 12).",
    "3) Centres : 5, 15, 25, 35. $m=frac{25+180+200+175}{30}=frac{580}{30}$, soit environ $19,3$ minutes."]],
  ["Vecteurs et translation", 2, [
    "$ABC$ est un triangle. $D$ et $E$ sont les images de $C$ et de $B$ par la translation de vecteur $vec{AB}$.",
    "1) Montrer que $B$ est le milieu de $[AE]$. (1 pt)",
    "2) Montrer que $CDEB$ est un parallélogramme. (1 pt)"], [
    "1) $E$ est l'image de $B$ : $vec{BE}=vec{AB}$, donc $B$ est le milieu de $[AE]$.",
    "2) $vec{CD}=vec{AB}$ et $vec{BE}=vec{AB}$, donc $vec{CD}=vec{BE}$ : $CDEB$ est un parallélogramme."]],
  ["Repère et droites", 4, [
    "Dans un repère orthonormé : $A(-1;3)$, $B(3;1)$, $C(-3;-1)$.",
    "1) Calculer $AB$, $AC$ et $BC$. (1,5 pt)",
    "2) En déduire la nature du triangle $ABC$. (0,5 pt)",
    "3) Déterminer l'équation réduite de $(AB)$. (1 pt)",
    "4) Déterminer celle de $(AC)$ et vérifier que $(AB)$ et $(AC)$ sont perpendiculaires. (1 pt)"], [
    "1) $AB=sqrt{4^2+(-2)^2}=sqrt{20}=2sqrt{5}$ ; $AC=sqrt{(-2)^2+(-4)^2}=2sqrt{5}$ ; $BC=sqrt{(-6)^2+(-2)^2}=sqrt{40}=2sqrt{10}$.",
    "2) $AB=AC$ et $AB^2+AC^2=40=BC^2$ : $ABC$ est rectangle et isocèle en $A$.",
    "3) $m=frac{-2}{4}=-frac{1}{2}$ ; $1=-frac{3}{2}+p$ donc $p=frac{5}{2}$. $(AB)$ : $y=-frac{1}{2}x+frac{5}{2}$.",
    "4) $m'=frac{-4}{-2}=2$ ; $3=-2+p$ donc $p=5$. $(AC)$ : $y=2x+5$. Et $-frac{1}{2} * 2=-1$ : elles sont perpendiculaires."]],
  ["Fonctions : choisir un taxi", 4, [
    "Tarif 1 : 6 DH par kilomètre. Tarif 2 : 20 DH de prise en charge, puis 4 DH par kilomètre. $x$ est la distance en km.",
    "1) Exprimer les prix $f(x)$ et $g(x)$ des tarifs 1 et 2, et donner la nature de chaque fonction. (1 pt)",
    "2) Calculer les deux prix pour 5 km. (1 pt)",
    "3) Pour quelle distance les prix sont-ils égaux ? (1 pt)",
    "4) Quel tarif choisir pour 15 km ? (1 pt)"], [
    "1) $f(x)=6x$, fonction linéaire. $g(x)=4x+20$, fonction affine.",
    "2) $f(5)=30$ DH et $g(5)=40$ DH.",
    "3) $6x=4x+20$ ; $2x=20$ ; $x=10$ km (60 DH dans les deux cas).",
    "4) $f(15)=90$ DH et $g(15)=80$ DH : le tarif 2 est plus avantageux."]],
  ["Espace", 3, [
    "$ABCDEFGH$ est un pavé droit : $AB=4$ cm, $AD=3$ cm et $AE=12$ cm.",
    "1) Montrer que $AC=5$ cm. (1 pt)",
    "2) Le triangle $ACG$ est rectangle en $C$. Calculer $AG$. (1 pt)",
    "3) On agrandit le pavé avec le rapport 2. Calculer le nouveau volume. (1 pt)"], [
    "1) $ABC$ est rectangle en $B$ avec $BC=AD=3$ : $AC=sqrt{16+9}=5$ cm.",
    "2) $CG=AE=12$ cm : $AG=sqrt{25+144}=sqrt{169}=13$ cm.",
    "3) $V=4 * 3 * 12=144$ cm³ ; $V'=2^3 * 144=1152$ cm³."]]] }
];
