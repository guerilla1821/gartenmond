/* Gartenmond: Pflanzenkatalog und Gießlogik.
   Wird von der App (index.html) und vom täglichen Benachrichtigungs-Job (scripts/notify.mjs) geladen. */
(function(G){
"use strict";
const P=(id,n,b,c,e,l,w,h,d,t,iv)=>({id,n,b,c,e,l,w,h,d,t,iv});
const CATALOG=[
P("edelrose","Edelrose / Beetrose","Rosa × hybrida","Rosen","B","Sonne",2,"winterhart, Veredelung schützen","Öfterblühend, braucht tiefgründigen, humosen Boden und einen luftigen Platz, damit das Laub schnell abtrocknet (beugt Sternrußtau vor). Nie dorthin pflanzen, wo zuvor Rosen standen.",[
 ["schnitt","03-15","04-25","Wenn die Forsythie blüht: auf 3–5 kräftige Triebe mit je 3–5 Augen kürzen. Schräg schneiden, 5 mm über einem nach außen zeigenden Auge. Totes und nach innen wachsendes Holz ganz entfernen."],
 ["duengen","03-25","04-30","Organischen Rosendünger streuen (ca. 60–80 g/m²) und flach einharken, danach gießen."],
 ["pflege","06-01","09-15","Verblühtes laufend bis zum ersten voll ausgebildeten, fünfteiligen Blatt abschneiden. Das bringt die Nachblüte."],
 ["duengen","06-15","07-05","Zweite Gabe nach der ersten Blüte. Ab Mitte Juli keinen Stickstoff mehr, damit die Triebe vor dem Winter ausreifen."],
 ["pflanzen","10-15","11-20","Wurzelnackte Rosen 24 h wässern, Wurzeln leicht einkürzen, Veredelungsstelle 5 cm unter die Erde setzen und kräftig einschlämmen."],
 ["schutz","11-05","12-05","Veredelungsstelle 15–20 cm hoch mit Erde oder Kompost anhäufeln, Tannenreisig darüberlegen. Im April wieder abtragen."]]),
P("strauchrose","Strauchrose / Englische Rose","Rosa (Strauchrosen)","Rosen","B","Sonne",2,"winterhart","Locker wachsend, 1–2 m hoch, oft duftend. Verträgt etwas mehr Schatten als Edelrosen, blüht aber in voller Sonne am reichsten.",[
 ["schnitt","03-15","04-25","Zur Forsythienblüte alle Triebe um etwa ein Drittel einkürzen. Alle 2–3 Jahre 1–2 der ältesten Triebe bodennah herausnehmen."],
 ["duengen","03-25","04-30","Rosendünger oder gut verrotteten Mist um die Pflanze verteilen und einarbeiten."],
 ["pflege","06-10","09-15","Verblühte Blütenbüschel abschneiden. Bei Hagebuttensorten im Herbst stehen lassen."],
 ["duengen","06-20","07-10","Nach der Hauptblüte nachdüngen, danach nicht mehr."],
 ["schutz","11-05","12-05","Basis anhäufeln, in rauen Lagen Reisig in die Triebe stecken."]]),
P("kletterrose","Kletterrose (öfterblühend)","Rosa (Climber)","Rosen","B","Sonne",2,"winterhart","Bildet steife, lange Triebe für Rankgitter, Bögen und Wände. Waagrecht gezogene Triebe blühen deutlich reicher.",[
 ["schnitt","03-15","04-20","Seitentriebe auf 2–5 Augen kürzen. Lange Haupttriebe möglichst waagrecht oder bogig anbinden. Alle paar Jahre einen alten Haupttrieb ersetzen."],
 ["duengen","03-25","04-30","Rosendünger geben und einarbeiten."],
 ["pflege","06-15","09-15","Verblühtes abschneiden, neue Triebe locker anbinden."],
 ["schutz","11-10","12-10","Basis anhäufeln. An sonnigen Wänden Schattiermatte gegen Wintersonne."]]),
P("bodendeckerrose","Bodendeckerrose","Rosa (Kleinstrauchrosen)","Rosen","B","Sonne",1,"sehr robust","Pflegeleicht und flächig, für Böschungen und Beetränder. Robuste ADR-Sorten kommen fast ohne Pflanzenschutz aus.",[
 ["schnitt","03-15","04-25","Alle 2–3 Jahre mit der Heckenschere auf 20–30 cm einkürzen, Totholz entfernen."],
 ["duengen","03-25","04-30","Eine Gabe Rosendünger genügt."]]),
P("bauernhortensie","Bauernhortensie","Hydrangea macrophylla","Sträucher","B","Halbschatten",3,"bedingt winterhart, Knospen frostempfindlich","Blüht am Vorjahrestrieb: Die Knospen für den Sommer sitzen schon im Herbst an den Triebspitzen. Braucht humosen, kalkarmen, stets feuchten Boden. Blaue Sorten bleiben nur in saurem Boden blau.",[
 ["schnitt","03-10","04-15","Nur alte Blütenstände bis zum ersten kräftigen Knospenpaar abschneiden und erfrorene oder sehr alte Triebe bodennah entfernen. Nicht stark kürzen, sonst fällt die Blüte aus."],
 ["duengen","04-01","07-31","Alle 3–4 Wochen Hortensien- oder Rhododendrondünger, ab August nicht mehr."],
 ["pflege","05-15","09-15","Bei Trockenheit morgens durchdringend gießen, möglichst Regenwasser (kalkarm)."],
 ["schutz","11-01","11-30","Verblühte Blütenstände über Winter stehen lassen, sie schützen die Knospen. Fuß mit Laub mulchen, bei Kahlfrost Vlies überlegen."]]),
P("rispenhortensie","Rispenhortensie","Hydrangea paniculata","Sträucher","B","Sonne",2,"voll winterhart","Blüht am diesjährigen Trieb und verträgt daher kräftigen Rückschnitt. Sonniger als die Bauernhortensie, Blüten färben sich im Herbst oft rosa.",[
 ["schnitt","02-15","03-31","Alle Triebe des Vorjahres auf 2–3 Knospenpaare zurückschneiden, schwache Triebe ganz entfernen. Je kräftiger der Schnitt, desto größer die Blüten."],
 ["duengen","04-01","06-30","Im Frühjahr Kompost oder Hortensiendünger, im Juni ein zweites Mal."],
 ["pflege","06-01","08-31","Bei Hitze gründlich gießen, Mulchschicht hält den Boden feucht."]]),
P("annabelle","Schneeballhortensie 'Annabelle'","Hydrangea arborescens","Sträucher","B","Halbschatten",3,"voll winterhart","Große weiße Ballblüten am neuen Holz. Neigt nach Regen zum Umkippen, eine Staudenstütze hilft.",[
 ["schnitt","02-15","03-31","Alle Triebe auf 20–30 cm über dem Boden zurückschneiden."],
 ["duengen","04-01","06-30","Kompost und Hortensiendünger, ab Juli nicht mehr."],
 ["pflege","05-01","05-31","Staudenring oder Stütze setzen, bevor die Triebe hoch sind."]]),
P("forsythie","Forsythie","Forsythia × intermedia","Sträucher","B","Sonne",2,"voll winterhart","Frühjahrsblüher am Vorjahrestrieb. Ohne Schnitt verkahlt der Strauch von innen.",[
 ["schnitt","04-15","05-25","Direkt nach der Blüte 3–4 der ältesten Triebe bodennah entfernen (Auslichten). Nicht einkürzen, sonst entstehen Besen."]]),
P("flieder","Flieder","Syringa vulgaris","Sträucher","B","Sonne",1,"voll winterhart","Duftender Frühsommerblüher, liebt kalkhaltigen Boden und volle Sonne. Bildet Wurzelausläufer.",[
 ["pflege","05-20","06-20","Verblühte Rispen ausbrechen, ohne die zwei neuen Knospen darunter zu verletzen."],
 ["schnitt","06-01","06-30","Nach der Blüte auslichten, Ausläufer am Boden abreißen statt abschneiden."],
 ["duengen","03-15","04-15","Kompost und etwas Kalk, falls der Boden sauer ist."]]),
P("sommerflieder","Sommerflieder","Buddleja davidii","Sträucher","B","Sonne",1,"winterhart, Basis schützen","Schmetterlingsmagnet, blüht am neuen Holz. Gilt in der Schweiz als invasiv: Samen vor der Reife abschneiden. Sterile Sorten wählen.",[
 ["schnitt","03-10","04-10","Kräftig auf 30–50 cm über dem Boden zurückschneiden."],
 ["pflege","07-01","09-30","Verblühte Rispen sofort abschneiden. Verhindert Selbstaussaat und verlängert die Blüte."]]),
P("lavendel","Lavendel","Lavandula angustifolia","Sträucher","B","Sonne",1,"winterhart bei trockenem Boden","Will Sonne, mageren und durchlässigen Boden und keine Staunässe. Kaum düngen. Nie ins alte, unbelaubte Holz schneiden, dort treibt er nicht mehr aus.",[
 ["schnitt","03-25","04-30","Um etwa zwei Drittel kürzen, aber immer einige beblätterte Triebabschnitte stehen lassen."],
 ["schnitt","07-15","08-15","Nach der Blüte um ein Drittel kürzen (Blütenstiele samt etwas Laub). Erhält die kompakte Form."],
 ["pflanzen","04-15","05-31","In durchlässigen Boden pflanzen, bei schwerem Boden Kies einarbeiten."],
 ["schutz","12-01","01-31","Nur bei Kahlfrost locker Reisig auflegen. Nässe schadet mehr als Kälte."]]),
P("buchs","Buchsbaum","Buxus sempervirens","Hecken","L","Halbschatten",2,"voll winterhart","Klassiker für Einfassungen und Kugeln. Hauptschädling ist der Buchsbaumzünsler: Raupen fressen sich von innen nach außen.",[
 ["pflege","04-01","09-30","Wöchentlich ins Innere schauen: Gespinste, Kotkrümel, grüne Raupen mit schwarzen Punkten. Früh befallen: absammeln oder mit Bacillus-thuringiensis-Präparat behandeln."],
 ["schnitt","05-20","06-25","Formschnitt nach dem ersten Austrieb, bei bedecktem Himmel (Sonnenbrandgefahr an frischen Schnittflächen)."],
 ["schnitt","08-15","09-10","Leichter Korrekturschnitt, später nicht mehr."],
 ["duengen","04-01","05-15","Buchs- oder Langzeitdünger, bei gelben Blättern zusätzlich Bittersalz."]]),
P("hainbuche","Hainbuchenhecke","Carpinus betulus","Hecken","L","Sonne",2,"voll winterhart","Sehr schnittverträgliche Laubhecke. Das braune Laub bleibt oft bis zum Frühjahr hängen und gibt Sichtschutz.",[
 ["schnitt","06-24","07-20","Hauptschnitt nach Johanni. Vorher auf brütende Vögel prüfen. Leicht trapezförmig schneiden, unten breiter als oben."],
 ["schnitt","08-20","09-20","Optionaler zweiter Formschnitt für exakte Kanten."],
 ["duengen","03-20","04-30","Hornspäne oder Kompost unter der Hecke verteilen."],
 ["pflanzen","10-15","11-30","Wurzelnackte Heckenpflanzen: 3–4 Stück pro Meter, nach dem Pflanzen um ein Drittel einkürzen."]]),
P("liguster","Ligusterhecke","Ligustrum vulgare","Hecken","L","Sonne",2,"voll winterhart","Heimisch, halbimmergrün, sehr robust. Blüten sind bei Insekten beliebt.",[
 ["schnitt","06-20","07-15","Hauptschnitt nach dem ersten Austrieb, vorher Nester prüfen."],
 ["schnitt","08-20","09-15","Zweiter Schnitt für dichte Form."],
 ["duengen","03-20","04-30","Kompost oder organischer Volldünger."]]),
P("thuja","Thujahecke","Thuja occidentalis","Hecken","L","Sonne",3,"voll winterhart","Immergrün und dicht, verträgt keinen Schnitt ins alte, braune Holz. Bei Trockenheit braune Stellen.",[
 ["schnitt","06-15","08-15","Nur im grünen Bereich schneiden, Spitze erst kappen, wenn die Endhöhe erreicht ist."],
 ["duengen","03-20","04-30","Koniferendünger mit Magnesium."],
 ["schutz","12-01","02-28","An frostfreien Tagen gießen, wenn der Winter trocken ist."]]),
P("kirschlorbeer","Kirschlorbeer","Prunus laurocerasus","Hecken","L","Halbschatten",2,"winterhart","Immergrüne Hecke. Gilt in der Schweiz als invasiv: Fruchtstände entfernen, damit Vögel die Samen nicht verbreiten. Bei Neupflanzung lieber heimische Alternativen (z. B. Eibe, Liguster).",[
 ["schnitt","06-20","07-20","Nach dem Austrieb mit der Handheckenschere schneiden. Elektrische Scheren zerfetzen die großen Blätter."],
 ["pflege","07-01","08-31","Fruchtstände abschneiden, bevor sie schwarz werden."]]),
P("rhododendron","Rhododendron","Rhododendron-Hybriden","Sträucher","B","Halbschatten",3,"winterhart","Braucht sauren, humosen Boden (pH 4,5–5,5) und Schutz vor Mittagssonne. Flache Wurzeln: nicht hacken, nur mulchen.",[
 ["pflege","05-20","06-25","Verblühte Dolden vorsichtig ausbrechen, die neuen Knospen darunter schonen."],
 ["duengen","03-20","04-30","Rhododendrondünger streuen, Rindenmulch erneuern."],
 ["duengen","06-01","06-30","Zweite, schwächere Gabe nach der Blüte."],
 ["schutz","12-01","02-28","Vor Wintersonne schützen, an frostfreien Tagen gießen (Frosttrocknis)."]]),
P("faecherahorn","Fächerahorn","Acer palmatum","Sträucher","L","Halbschatten",2,"winterhart, junge Triebe spätfrostgefährdet","Langsam wachsend, wichtigste Pflege ist Zurückhaltung beim Schnitt. Kein praller Süd-Westwind.",[
 ["schnitt","07-15","08-31","Nur bei Bedarf: störende oder tote Zweige auf Astring entfernen. Im Frühjahr blutet er stark."],
 ["duengen","04-01","05-15","Wenig organischer Dünger genügt."],
 ["schutz","11-01","11-30","Im Kübel: Topf mit Jute und Vlies einpacken, auf Holzfüße stellen."]]),
P("pfingstrose","Pfingstrose","Paeonia lactiflora","Stauden","B","Sonne",2,"voll winterhart","Langlebige Staude, wird mit den Jahren schöner. Verträgt Umsetzen schlecht und blüht nicht, wenn sie zu tief gepflanzt ist.",[
 ["duengen","03-15","04-15","Etwas Kompost um die Triebe, keinen Frischmist."],
 ["pflege","05-01","05-20","Staudenring setzen, bevor die schweren Blüten kommen."],
 ["pflege","06-10","07-10","Verblühtes abschneiden, Laub stehen lassen."],
 ["teilen","08-25","09-30","Nur bei Bedarf alle 8–10 Jahre: teilen, Augen max. 3–5 cm unter die Erde."],
 ["schnitt","10-15","11-30","Laub bodennah abschneiden und entsorgen (nicht kompostieren), beugt Grauschimmel vor."]]),
P("rittersporn","Rittersporn","Delphinium elatum","Stauden","B","Sonne",2,"voll winterhart","Hohe Blütenkerzen in Blau. Starkzehrer und Schneckenliebling.",[
 ["duengen","04-01","05-15","Kompost und organischen Volldünger, im Mai nochmals."],
 ["pflege","04-01","06-15","Schnecken kontrollieren, Austrieb ist besonders gefährdet."],
 ["schnitt","06-25","07-20","Nach der ersten Blüte handbreit über dem Boden abschneiden (Remontierschnitt). Im September folgt eine zweite Blüte."]]),
P("katzenminze","Katzenminze","Nepeta × faassenii","Stauden","B","Sonne",1,"voll winterhart","Unverwüstlich, lange Blütezeit, beliebt bei Bienen. Passt zu Rosen.",[
 ["schnitt","06-25","07-20","Nach der ersten Blüte um die Hälfte zurückschneiden, dann blüht sie erneut."],
 ["schnitt","03-01","03-31","Alte Triebe bodennah abschneiden."]]),
P("storchschnabel","Storchschnabel","Geranium (Stauden)","Stauden","B","Halbschatten",2,"voll winterhart","Bodendeckende, unkomplizierte Staude für Sonne bis Halbschatten.",[
 ["schnitt","07-01","07-31","Nach der Blüte bodennah zurückschneiden, frisches Laub und oft Nachblüte."],
 ["teilen","03-15","04-30","Alle 4–5 Jahre teilen, wenn die Mitte verkahlt."]]),
P("funkie","Funkie","Hosta","Stauden","L","Schatten",3,"voll winterhart","Blattschmuckstaude für Schatten und Halbschatten. Schnecken sind der Hauptgegner.",[
 ["pflege","04-01","06-15","Ab Austrieb Schneckenschutz: absammeln am Abend, Schneckenkragen oder Eisen-III-Phosphat."],
 ["teilen","03-25","04-30","Teilen, sobald die Spitzen sichtbar sind, mit dem Spaten durchstechen."],
 ["duengen","04-01","05-15","Kompost und etwas Hornspäne."],
 ["schnitt","11-01","11-30","Eingezogenes Laub entfernen (Schneckenverstecke)."]]),
P("sonnenhut","Sonnenhut","Echinacea purpurea","Stauden","B","Sonne",1,"winterhart","Präriestaude, blüht bis in den Herbst. Samenstände sind Vogelfutter und Winterschmuck.",[
 ["schnitt","03-01","03-31","Samenstände über Winter stehen lassen, im März bodennah schneiden."],
 ["pflege","07-15","09-15","Verblühtes abschneiden verlängert die Blüte."]]),
P("fetthenne","Fetthenne","Hylotelephium (Sedum telephium)","Stauden","B","Sonne",1,"voll winterhart","Spätblüher für trockene Plätze, im Herbst Insektenmagnet. Steht im Winter dekorativ.",[
 ["schnitt","03-01","03-31","Alte Stängel bodennah abschneiden."],
 ["pflege","05-20","06-10","Chelsea-Chop: um ein Drittel einkürzen, dann kippt sie nicht auseinander."],
 ["teilen","04-01","04-30","Alle 3–4 Jahre teilen."]]),
P("taglilie","Taglilie","Hemerocallis","Stauden","B","Sonne",2,"voll winterhart","Robust und langlebig, jede Blüte hält nur einen Tag.",[
 ["pflege","07-01","08-31","Verblühte Stiele bodennah entfernen."],
 ["teilen","08-20","09-20","Alle 5 Jahre teilen, Laub auf 15 cm einkürzen."],
 ["duengen","04-01","05-15","Kompost genügt."]]),
P("herbstanemone","Herbstanemone","Anemone hupehensis","Stauden","B","Halbschatten",2,"winterhart, jung schützen","Blüht von August bis Oktober, breitet sich mit Ausläufern aus.",[
 ["schnitt","02-20","03-31","Abgestorbenes Laub im Frühjahr entfernen."],
 ["schutz","11-01","11-30","Im ersten Winter mit Laub abdecken."]]),
P("christrose","Christrose","Helleborus niger","Stauden","B","Halbschatten",2,"voll winterhart","Winterblüher, giftig, liebt Kalk und ungestörten Standort.",[
 ["pflege","12-01","01-31","Alte, fleckige Blätter abschneiden, damit die Blüten frei stehen und Schwarzfleckenkrankheit sich nicht ausbreitet."],
 ["duengen","03-15","04-15","Kompost und etwas Kalk."]]),
P("chinaschilf","Chinaschilf","Miscanthus sinensis","Gräser","L","Sonne",2,"voll winterhart","Strukturgras mit Winteraspekt. Halme stehen bis zum Frühjahr.",[
 ["schutz","11-01","11-30","Halme locker zusammenbinden. Schützt das Herz vor Nässe."],
 ["schnitt","03-01","04-10","Vor dem Neuaustrieb bodennah auf 10–15 cm zurückschneiden (Handschuhe, Blätter sind scharf)."],
 ["teilen","04-15","05-31","Bei Bedarf teilen, Gräser erst bei Wärme umsetzen."]]),
P("pampasgras","Pampasgras","Cortaderia selloana","Gräser","L","Sonne",1,"bedingt winterhart","Imposant, aber nässeempfindlich. Wasser im Herz führt zu Fäulnis.",[
 ["schutz","10-25","11-20","Blätter zu einem Schopf zusammenbinden, Basis mit Laub bedecken."],
 ["schnitt","04-01","04-30","Alte Halme herausschneiden, wenn kein Frost mehr droht."]]),
P("lampenputzergras","Lampenputzergras","Pennisetum alopecuroides","Gräser","L","Sonne",2,"winterhart","Kompaktes Gras mit flauschigen Ähren, schön im Herbst.",[
 ["schnitt","03-15","04-15","Bodennah zurückschneiden, sobald Neuaustrieb sichtbar ist."],
 ["schutz","11-01","11-30","Halme stehen lassen, nicht zurückschneiden."]]),
P("tulpe","Tulpen","Tulipa","Zwiebeln & Knollen","W","Sonne",1,"winterhart","Brauchen kalten Winter für die Blüte. Mäuse lieben sie: in Wühlmausgebieten Pflanzkörbe verwenden.",[
 ["pflanzen","10-01","11-20","15–20 cm tief setzen (dreifache Zwiebelhöhe), Spitze nach oben, in Tuffs zu 10–15 Stück."],
 ["duengen","03-01","03-31","Beim Austrieb etwas Kompost oder Zwiebelblumendünger."],
 ["pflege","05-01","06-15","Verblühtes abschneiden, Laub einziehen lassen, bis es gelb ist. Erst dann entfernen."]]),
P("narzisse","Narzissen","Narcissus","Zwiebeln & Knollen","W","Sonne",2,"voll winterhart","Verwildern gut, werden von Wühlmäusen gemieden.",[
 ["pflanzen","09-01","10-31","10–15 cm tief setzen, möglichst bis Ende Oktober, damit sie noch einwurzeln."],
 ["pflege","04-20","06-10","Samenstände abknipsen, Laub mindestens 6 Wochen stehen lassen."],
 ["teilen","06-15","07-31","Bei nachlassender Blüte Horste ausgraben, teilen, sofort neu setzen."]]),
P("krokus","Krokusse","Crocus","Zwiebeln & Knollen","W","Sonne",1,"voll winterhart","Frühe Bienenweide, gut im Rasen zum Verwildern. Rasen erst mähen, wenn das Laub eingezogen ist.",[
 ["pflanzen","09-15","11-15","5–8 cm tief in Gruppen stecken, im Rasen mit einem Pflanzstab."]]),
P("allium","Zierlauch","Allium (Zierlauch)","Zwiebeln & Knollen","W","Sonne",1,"winterhart","Kugelblüten im Frühsommer, Samenstände bleiben lange dekorativ.",[
 ["pflanzen","09-15","10-31","15–20 cm tief setzen, durchlässiger Boden."],
 ["pflege","07-01","08-31","Laub einziehen lassen, Samenstände nach Wunsch stehen lassen."]]),
P("dahlie","Dahlien","Dahlia","Zwiebeln & Knollen","B","Sonne",3,"nicht winterhart","Knollen müssen frostfrei überwintern. Blühen von Juli bis zum Frost, Starkzehrer.",[
 ["auspflanzen","05-15","06-10","Nach den Eisheiligen Knollen 5–10 cm tief setzen, Stütze gleich mit einstecken."],
 ["duengen","06-15","08-15","Alle 3 Wochen Blühdünger, kaliumbetont."],
 ["pflege","07-01","10-15","Verblühtes laufend abschneiden, Schnecken kontrollieren."],
 ["schutz","10-20","11-15","Nach dem ersten Frost Stängel auf 10 cm kürzen, Knollen ausgraben, abtrocknen lassen und bei 5–8 °C luftig und dunkel lagern."]]),
P("rosmarin","Rosmarin","Salvia rosmarinus","Kräuter","L","Sonne",1,"bedingt winterhart","Mediterran: Sonne, Wärme, magerer Boden. Im Kübel sicherer zu überwintern.",[
 ["schnitt","04-15","05-31","Nach der Blüte leicht in Form schneiden, nicht ins alte Holz."],
 ["ernte","05-01","09-30","Triebspitzen ernten, das hält ihn buschig."],
 ["schutz","10-20","11-20","Kübel hell und frostfrei bei 5–10 °C überwintern. Im Beet: Vlies und Reisig, geschützter Platz an der Hauswand."]]),
P("salbei","Salbei","Salvia officinalis","Kräuter","L","Sonne",1,"winterhart","Halbstrauch, verholzt mit den Jahren. Rückschnitt hält ihn jung.",[
 ["schnitt","04-01","04-30","Um ein Drittel einkürzen, immer über beblätterten Abschnitten."],
 ["ernte","05-15","09-30","Blätter vor der Blüte ernten, dann ist das Aroma am stärksten."]]),
P("thymian","Thymian","Thymus vulgaris","Kräuter","L","Sonne",1,"winterhart","Bodendeckend bis halbstrauchig, mag Kalk und Trockenheit.",[
 ["schnitt","04-01","04-30","Um ein Drittel zurückschneiden."],
 ["ernte","05-15","09-15","Triebspitzen laufend ernten, vor der Blüte am würzigsten."]]),
P("schnittlauch","Schnittlauch","Allium schoenoprasum","Kräuter","L","Halbschatten",2,"voll winterhart","Ausdauernd, treibt nach jedem Schnitt neu.",[
 ["teilen","03-15","04-30","Alle 3 Jahre Horst teilen, verjüngt die Pflanze."],
 ["ernte","04-01","10-15","Halme 3 cm über dem Boden abschneiden, nicht nur die Spitzen."]]),
P("minze","Minze","Mentha","Kräuter","L","Halbschatten",3,"voll winterhart","Wuchert stark über Ausläufer. Am besten mit Wurzelsperre oder im Topf.",[
 ["schnitt","06-15","07-15","Vor oder in der Blüte kräftig zurückschneiden, treibt frisch nach."],
 ["ernte","05-01","09-30","Triebspitzen ernten."]]),
P("apfelbaum","Apfelbaum","Malus domestica","Obst","F","Sonne",2,"voll winterhart","Der Schnitt bestimmt Ertrag und Gesundheit. Ziel ist eine lichte Krone, in die Sonne fällt.",[
 ["schnitt","01-15","03-15","Winterschnitt an frostfreien Tagen (nicht unter −5 °C): nach innen wachsende, sich kreuzende und steile Triebe entfernen, Leittriebe einkürzen."],
 ["duengen","03-15","04-30","Kompost auf die Baumscheibe, Baumscheibe frei von Gras halten."],
 ["schnitt","07-15","08-15","Sommerschnitt: Wasserschosse (senkrechte Triebe) ausreißen oder abschneiden."],
 ["ernte","08-20","10-20","Reif, wenn sich der Apfel mit einer Drehung leicht vom Zweig löst und die Kerne braun sind."],
 ["pflanzen","10-20","11-30","Pflanzloch doppelt so groß wie der Wurzelballen, Pfahl auf der Westseite, Veredelungsstelle über der Erde."]]),
P("kirschbaum","Süßkirsche","Prunus avium","Obst","F","Sonne",2,"voll winterhart","Wird groß. Wunden heilen im Sommer am besten, daher Schnitt nach der Ernte.",[
 ["ernte","06-01","07-15","Mit Stiel ernten, wenn die Früchte vollfarbig sind."],
 ["schnitt","07-15","08-31","Direkt nach der Ernte auslichten: abgetragene und nach innen wachsende Äste entfernen."],
 ["duengen","03-15","04-15","Kompost auf die Baumscheibe."]]),
P("zwetschge","Zwetschge","Prunus domestica","Obst","F","Sonne",2,"voll winterhart","Robust, trägt am zwei- bis dreijährigen Holz.",[
 ["schnitt","07-20","08-31","Nach der Ernte auslichten, Konkurrenztriebe entfernen."],
 ["ernte","08-15","09-30","Reif, wenn sie am Stielansatz leicht schrumpelig sind."],
 ["duengen","03-15","04-15","Kompost oder organischer Obstdünger."]]),
P("himbeere","Himbeeren (Sommer)","Rubus idaeus","Obst","F","Sonne",2,"voll winterhart","Sommersorten tragen an den Ruten des Vorjahres.",[
 ["ernte","06-20","07-31","Alle 2–3 Tage pflücken, vollreif schmecken sie am besten."],
 ["schnitt","08-01","08-31","Abgetragene Ruten bodennah abschneiden, pro Meter 8–10 kräftige Jungruten stehen lassen."],
 ["duengen","03-15","04-15","Beerendünger und Mulch, flach wurzelnd: nicht hacken."]]),
P("herbsthimbeere","Himbeeren (Herbst)","Rubus idaeus 'Autumn Bliss' u. a.","Obst","F","Sonne",2,"voll winterhart","Tragen am diesjährigen Trieb, praktisch madenfrei.",[
 ["schnitt","02-01","03-15","Alle Ruten bodennah abschneiden."],
 ["ernte","08-15","10-15","Laufend pflücken."],
 ["duengen","03-20","04-30","Beerendünger und Mulch."]]),
P("johannisbeere","Johannisbeere","Ribes rubrum","Obst","F","Sonne",2,"voll winterhart","Trägt am besten an 1- bis 3-jährigem Holz.",[
 ["ernte","06-20","07-31","Ganze Rispen abzupfen, wenn alle Beeren gefärbt sind."],
 ["schnitt","07-20","08-31","Nach der Ernte die ältesten Triebe bodennah entfernen, 8–10 Haupttriebe behalten."],
 ["duengen","03-15","04-15","Beerendünger, Mulch aus Rasenschnitt."]]),
P("erdbeere","Erdbeeren","Fragaria × ananassa","Obst","F","Sonne",2,"winterhart","Beet alle 3 Jahre erneuern, der Ertrag lässt dann deutlich nach.",[
 ["ernte","06-01","07-10","Morgens pflücken, mit Stiel."],
 ["pflege","07-15","08-31","Nach der Ernte Ausläufer und alte Blätter entfernen, Herz schonen."],
 ["pflanzen","07-20","08-31","Neue Pflanzen setzen, Herz nicht mit Erde bedecken."],
 ["duengen","08-01","08-31","Nach der Ernte Beerendünger, legt die Blüten fürs nächste Jahr an."]]),
P("clematis3","Clematis (Gruppe 3, sommerblühend)","Clematis viticella u. a.","Kletterpflanzen","B","Sonne",2,"voll winterhart","Blüht am neuen Trieb. Fuß beschatten, Kopf in die Sonne.",[
 ["schnitt","02-20","03-31","Alle Triebe auf 20–40 cm über dem Boden zurückschneiden."],
 ["duengen","04-01","06-30","Organischer Dünger im April und Juni."],
 ["pflege","04-15","06-15","Neue Triebe ans Gitter leiten."]]),
P("clematis1","Clematis (Gruppe 1, frühblühend)","Clematis montana / alpina","Kletterpflanzen","B","Sonne",2,"voll winterhart","Blüht im Frühling am alten Holz. Nur schneiden, wenn sie zu groß wird.",[
 ["schnitt","05-20","06-30","Direkt nach der Blüte bei Bedarf einkürzen und auslichten."],
 ["duengen","03-15","04-15","Kompost um den Fuß."]]),
P("blauregen","Blauregen","Wisteria sinensis","Kletterpflanzen","B","Sonne",2,"winterhart","Sehr wüchsig, braucht stabiles Gerüst. Ohne Schnitt kaum Blüten.",[
 ["schnitt","07-15","08-20","Sommerschnitt: diesjährige Langtriebe auf 4–6 Blätter kürzen."],
 ["schnitt","01-15","02-28","Winterschnitt: dieselben Kurztriebe auf 2–3 Knospen kürzen. Dicke Blütenknospen schonen."]]),
P("efeu","Efeu","Hedera helix","Kletterpflanzen","L","Schatten",2,"voll winterhart","Immergrün, wichtig für Insekten im Herbst. Haftwurzeln können Putz beschädigen.",[
 ["schnitt","03-15","04-30","Von Fenstern, Dachrinnen und Holz fernhalten, Ränder einkürzen."]]),
P("geranie","Geranien","Pelargonium","Kübelpflanzen","B","Sonne",2,"nicht winterhart","Balkonklassiker. Lässt sich hell und kühl gut überwintern.",[
 ["auspflanzen","05-15","06-05","Nach den Eisheiligen ins Freie, Balkonkästen mit frischer Erde."],
 ["duengen","05-20","08-31","Wöchentlich Flüssigdünger für Balkonpflanzen ins Gießwasser."],
 ["pflege","06-01","09-30","Verblühtes samt Stiel ausbrechen."],
 ["schutz","10-05","10-31","Vor dem ersten Frost einräumen, auf ein Drittel zurückschneiden, hell bei 5–10 °C kaum gießen."]]),
P("oleander","Oleander","Nerium oleander","Kübelpflanzen","B","Sonne",3,"leichter Frost bis ca. −5 °C","Mediterrane Kübelpflanze, giftig. Braucht im Sommer viel Wasser und Dünger.",[
 ["schnitt","03-01","04-15","Vor dem Ausräumen: einzelne lange oder kahle Triebe bodennah schneiden. Blütenstände nicht abschneiden, sie blühen nach."],
 ["auspflanzen","04-20","05-20","Ausräumen, wenn keine Fröste unter −3 °C mehr drohen, zuerst in den Halbschatten."],
 ["duengen","05-01","08-31","Wöchentlich Kübelpflanzendünger, Untersetzer darf Wasser haben."],
 ["schutz","10-25","11-20","So lange wie möglich draußen lassen, vor Frost unter −5 °C hell und kühl (5–10 °C) einräumen."]]),
P("olivenbaum","Olivenbaum","Olea europaea","Kübelpflanzen","F","Sonne",1,"leichter Frost bis ca. −5 °C","Robust im Kübel, verträgt Trockenheit besser als Nässe.",[
 ["schnitt","03-15","04-30","Krone auslichten, nach innen wachsende Zweige entfernen."],
 ["duengen","04-15","08-15","Alle 2 Wochen Kübelpflanzendünger."],
 ["schutz","11-01","11-30","Hell und kühl (5–10 °C) überwintern, wenig gießen. In milden Lagen mit Vlies draußen möglich."]]),
P("petunie","Petunien / Surfinien","Petunia","Kübelpflanzen","B","Sonne",3,"nicht winterhart","Blühen den ganzen Sommer, brauchen Eisenvorrat (sonst gelbe Blätter).",[
 ["auspflanzen","05-15","06-05","Nach den Eisheiligen pflanzen."],
 ["duengen","05-25","09-15","Wöchentlich Petunien- oder Balkondünger mit Eisen."],
 ["schnitt","07-15","08-10","Bei langen, kahlen Trieben um ein Drittel einkürzen, verjüngt die Pflanze."]]),
P("rasen","Rasen","Poa / Lolium / Festuca","Rasen","L","Sonne",2,"winterhart","Dichter Rasen ist die Folge von regelmäßigem Mähen, ausreichender Nährstoffversorgung und gelegentlichem, tiefem Gießen.",[
 ["duengen","03-20","04-30","Langzeit-Rasendünger, sobald das Gras wächst."],
 ["pflege","04-15","05-20","Bei Rasenfilz vertikutieren (Messer nur 2–3 mm tief), Lücken nachsäen."],
 ["duengen","06-01","06-30","Zweite Düngung im Frühsommer."],
 ["aussaat","08-20","09-20","Kahle Stellen nachsäen, Saat 1 cm einrechen, 3 Wochen feucht halten."],
 ["duengen","09-15","10-20","Herbstdünger, kaliumbetont, stärkt gegen Frost und Pilze."],
 ["pflege","10-20","11-20","Letzter Schnitt auf 4–5 cm, Laub abrechen."]]),
/* ---- Erweiterung: Sträucher ---- */
P("weigelie","Weigelie","Weigela florida","Sträucher","B","Sonne",2,"voll winterhart","Blüht im Mai und Juni am Vorjahrestrieb, oft mit Nachblüte im Sommer. Wird ohne Schnitt nach einigen Jahren sparrig.",[
 ["schnitt","06-10","07-10","Direkt nach der Blüte 2–3 der ältesten Triebe bodennah herausschneiden, abgeblühte Zweige bis zu einem kräftigen Seitentrieb einkürzen."],
 ["duengen","03-20","04-30","Kompost um den Strauch verteilen."]]),
P("spiere-fruehling","Frühlingsspiere / Brautspiere","Spiraea × arguta, S. × vanhouttei","Sträucher","B","Sonne",1,"voll winterhart","Weiße Blütenkaskaden im April und Mai am Vorjahrestrieb. Anspruchslos.",[
 ["schnitt","05-15","06-15","Nach der Blüte alle 2–3 Jahre die ältesten Triebe bodennah entfernen. Nicht einkürzen, sonst geht die überhängende Form verloren."]]),
P("spiere-sommer","Sommerspiere","Spiraea japonica","Sträucher","B","Sonne",1,"voll winterhart","Kompakter Kleinstrauch mit rosa Blütendolden im Sommer, blüht am neuen Holz.",[
 ["schnitt","03-01","03-31","Kräftig auf 20–30 cm über dem Boden zurückschneiden, das hält ihn kompakt und blühfreudig."],
 ["pflege","07-15","08-31","Verblühte Dolden abschneiden, oft folgt eine Nachblüte."]]),
P("deutzie","Deutzie / Sternchenstrauch","Deutzia","Sträucher","B","Sonne",2,"voll winterhart","Weiße bis rosa Blütenrispen im Frühsommer am Vorjahrestrieb.",[
 ["schnitt","06-15","07-15","Nach der Blüte auslichten: älteste Triebe bodennah entfernen, Verblühtes bis zu einem jungen Seitentrieb kürzen."]]),
P("pfeifenstrauch","Pfeifenstrauch / Falscher Jasmin","Philadelphus coronarius","Sträucher","B","Sonne",2,"voll winterhart","Stark duftende weiße Blüten im Juni. Robust und schnell wachsend.",[
 ["schnitt","06-20","07-20","Nach der Blüte ein Drittel der ältesten Triebe bodennah herausnehmen."],
 ["duengen","03-20","04-30","Kompost oder organischer Volldünger."]]),
P("kolkwitzie","Kolkwitzie / Perlmuttstrauch","Kolkwitzia amabilis","Sträucher","B","Sonne",1,"voll winterhart","Überhängender Strauch mit zartrosa Glöckchen im Mai und Juni.",[
 ["schnitt","06-15","07-15","Nach der Blüte alle 2–3 Jahre alte Triebe bodennah entfernen, sonst verkahlt er."]]),
P("zierquitte","Zierquitte","Chaenomeles","Sträucher","B","Sonne",1,"voll winterhart","Leuchtend rote oder orange Blüten vor dem Laub, im Herbst duftende Früchte (gekocht essbar).",[
 ["schnitt","04-25","05-31","Nach der Blüte auslichten und zu lange Triebe einkürzen."],
 ["ernte","09-20","10-31","Früchte für Gelee ernten, wenn sie gelb sind und duften."]]),
P("schneeball","Gewöhnlicher Schneeball","Viburnum opulus 'Roseum'","Sträucher","B","Halbschatten",3,"voll winterhart","Ballförmige weiße Blüten im Mai. Wird gerne von Schwarzen Bohnenläusen und dem Schneeballblattkäfer befallen.",[
 ["pflege","04-20","06-15","Triebspitzen auf Blattläuse und Lochfraß (Blattkäferlarven) kontrollieren, befallene Spitzen abschneiden."],
 ["schnitt","06-01","06-30","Nach der Blüte nur auslichten, älteste Triebe bodennah."],
 ["pflege","11-01","02-28","Im Winter Zweigspitzen auf Eigelege des Blattkäfers absuchen (kleine Narben in Reihen) und abschneiden."]]),
P("duftschneeball","Winter-Duftschneeball","Viburnum × bodnantense","Sträucher","B","Halbschatten",2,"voll winterhart","Blüht duftend in milden Phasen von November bis März.",[
 ["schnitt","04-01","04-30","Nach der Blüte nur alte Triebe bodennah entfernen, nicht einkürzen."]]),
P("garteneibisch","Garteneibisch / Hibiskus","Hibiscus syriacus","Sträucher","B","Sonne",2,"winterhart, jung schützen","Blüht von Juli bis September am neuen Holz und treibt im Frühjahr spät aus. Erst ab Juni als tot einstufen.",[
 ["schnitt","03-01","04-15","Vorjahrestriebe um ein Drittel einkürzen, schwache und nach innen wachsende Triebe entfernen."],
 ["duengen","04-15","06-30","Blühpflanzendünger im Frühjahr und Frühsommer."],
 ["schutz","11-01","11-30","Junge Pflanzen: Wurzelbereich mit Laub mulchen."]]),
P("bartblume","Bartblume","Caryopteris × clandonensis","Sträucher","B","Sonne",1,"bedingt winterhart","Blaue Spätsommerblüte, Bienenmagnet. Mag es trocken und warm.",[
 ["schnitt","03-20","04-20","Auf 10–20 cm über dem Boden zurückschneiden, sobald keine starken Fröste mehr drohen."],
 ["schutz","11-15","12-15","Basis mit Laub oder Reisig abdecken."]]),
P("blauraute","Blauraute / Perovskie","Salvia yangii (Perovskia)","Sträucher","B","Sonne",1,"winterhart","Silbriges Laub, lavendelblaue Rispen von Juli bis September. Für trockene, sonnige Plätze.",[
 ["schnitt","04-01","04-30","Auf 20–30 cm zurückschneiden, wenn der Neuaustrieb sichtbar wird."]]),
P("fingerstrauch","Fingerstrauch","Potentilla fruticosa","Sträucher","B","Sonne",1,"voll winterhart","Kleiner, sehr robuster Dauerblüher von Juni bis Oktober.",[
 ["schnitt","03-01","04-15","Um ein Drittel einkürzen, alle paar Jahre einige alte Triebe bodennah entfernen."]]),
P("zaubernuss","Zaubernuss","Hamamelis × intermedia","Sträucher","B","Halbschatten",2,"voll winterhart","Fadenförmige Winterblüten, oft duftend, prachtvolle Herbstfärbung. Wächst langsam und verträgt Schnitt schlecht.",[
 ["schnitt","03-15","04-15","Nur bei Bedarf direkt nach der Blüte: störende Triebe entfernen. Wildtriebe unterhalb der Veredelung bodennah abreißen."],
 ["pflege","06-01","08-31","Bei Trockenheit gießen und mulchen, flache Wurzeln."]]),
P("felsenbirne","Felsenbirne","Amelanchier lamarckii","Sträucher","B","Sonne",1,"voll winterhart","Weiße Frühlingsblüte, essbare blauschwarze Beeren im Juni, leuchtend rote Herbstfärbung.",[
 ["ernte","06-15","07-15","Beeren ernten, wenn sie dunkelblau sind. Vögel sind schnell."],
 ["schnitt","07-15","08-31","Nur bei Bedarf auslichten, sie wächst von selbst in schöner Form."]]),
P("kornelkirsche","Kornelkirsche","Cornus mas","Sträucher","B","Sonne",1,"voll winterhart","Heimischer Großstrauch mit gelber Blüte im März, essbare rote Früchte im Spätsommer. Wichtige frühe Bienenweide.",[
 ["schnitt","04-01","04-30","Nach der Blüte nur auslichten, als Hecke auch Formschnitt im Juni."],
 ["ernte","08-20","09-30","Früchte ernten, wenn sie dunkelrot sind und sich leicht lösen."]]),
P("hartriegel","Roter Hartriegel","Cornus alba 'Sibirica'","Sträucher","L","Sonne",3,"voll winterhart","Leuchtend rote Rinde im Winter, die nur an jungen Trieben kräftig ist.",[
 ["schnitt","03-01","03-31","Jedes Jahr ein Drittel der ältesten, dunkleren Triebe bodennah schneiden, damit viele rote Jungtriebe nachkommen."]]),
P("berberitze","Berberitze","Berberis thunbergii","Sträucher","L","Sonne",1,"voll winterhart","Bedornter Kleinstrauch, oft mit rotem Laub. Gut als niedrige Hecke.",[
 ["schnitt","06-15","07-15","Formschnitt nach dem Austrieb, Handschuhe tragen."],
 ["schnitt","03-01","03-31","Alle paar Jahre alte Triebe bodennah entfernen."]]),
P("feuerdorn","Feuerdorn","Pyracantha coccinea","Sträucher","F","Sonne",1,"winterhart","Immergrün, weiße Blüte im Mai, orange oder rote Beeren bis in den Winter. Gut an Wänden.",[
 ["schnitt","06-01","06-30","Nach der Blüte überlange Triebe kürzen, dabei Fruchtansätze schonen."],
 ["schnitt","08-15","09-10","Neue Triebe, die die Beeren verdecken, auf 2–3 Blätter einkürzen."]]),
P("ranunkelstrauch","Ranunkelstrauch","Kerria japonica","Sträucher","B","Halbschatten",2,"voll winterhart","Goldgelbe Blüten im April und Mai, grüne Triebe auch im Winter. Bildet Ausläufer.",[
 ["schnitt","05-15","06-15","Nach der Blüte abgeblühte Triebe bodennah entfernen, Ausläufer abstechen."]]),
P("johanniskraut","Strauch-Johanniskraut","Hypericum 'Hidcote'","Sträucher","B","Sonne",1,"winterhart","Goldgelbe Schalenblüten von Juli bis Oktober am neuen Holz.",[
 ["schnitt","03-01","03-31","Um die Hälfte zurückschneiden, erfrorene Spitzen entfernen."]]),
P("skimmie","Skimmie","Skimmia japonica","Sträucher","B","Schatten",2,"winterhart","Immergrüner Zwergstrauch mit roten Knospen im Winter. Braucht sauren, feuchten Boden und keine Wintersonne.",[
 ["duengen","04-01","05-15","Rhododendrondünger, mit Laub- oder Rindenmulch abdecken."],
 ["schutz","12-01","02-28","Vor Wintersonne schützen, an frostfreien Tagen gießen."]]),
P("glanzmispel","Glanzmispel 'Red Robin'","Photinia × fraseri","Hecken","L","Sonne",2,"bedingt winterhart","Immergrün mit leuchtend rotem Austrieb. Jeder Schnitt löst neuen roten Austrieb aus.",[
 ["schnitt","05-25","06-20","Formschnitt nach dem ersten Austrieb."],
 ["schnitt","08-01","08-31","Zweiter Schnitt für erneuten roten Austrieb, später nicht mehr."],
 ["schutz","12-01","02-28","Vor Wintersonne und Ostwind schützen, an frostfreien Tagen gießen."]]),
P("eibe","Eibe","Taxus baccata","Hecken","L","Schatten",2,"voll winterhart","Heimisch, sehr langlebig und als einziges Nadelgehölz auch aus altem Holz austriebsfähig. Alle Teile außer dem roten Samenmantel sind giftig.",[
 ["schnitt","06-20","08-31","Formschnitt nach dem Austrieb, bei Bedarf auch kräftiger Verjüngungsschnitt."],
 ["duengen","03-20","04-30","Kompost oder Koniferendünger."]]),
P("magnolie","Tulpen-Magnolie","Magnolia × soulangeana","Sträucher","B","Sonne",2,"winterhart, Blüte spätfrostgefährdet","Große Blüten vor dem Laubaustrieb im April. Verträgt Schnitt schlecht, Wunden heilen langsam.",[
 ["schnitt","06-15","07-31","Nur bei Bedarf einzelne störende Äste auf Astring entfernen, nie einkürzen."],
 ["duengen","03-15","04-15","Etwas saurer Dünger oder Kompost, flache Wurzeln: nicht hacken."],
 ["pflanzen","04-01","05-15","Im Frühjahr pflanzen, nicht im Herbst."]]),
P("ginster","Edelginster","Cytisus scoparius","Sträucher","B","Sonne",1,"winterhart","Gelbe Blütenfülle im Mai auf mageren, sauren Böden. Kurzlebig und nicht ins alte Holz schneiden.",[
 ["schnitt","06-01","06-30","Nach der Blüte die grünen Triebe um die Hälfte einkürzen (Samenhülsen weg). Nicht ins verholzte Holz."]]),
P("schneeheide","Schneeheide","Erica carnea","Sträucher","B","Sonne",1,"voll winterhart","Blüht von Dezember bis April, verträgt als einzige Heide Kalk.",[
 ["schnitt","04-01","04-30","Nach der Blüte die verblühten Triebe mit der Schere einkürzen."]]),
P("besenheide","Besenheide","Calluna vulgaris","Sträucher","B","Sonne",2,"winterhart","Spätsommerblüher für sauren, sandigen Boden.",[
 ["schnitt","03-15","04-15","Verblühte Triebe vom Vorjahr bis ins grüne Laub einkürzen, nicht ins Holz."],
 ["schutz","12-01","02-28","Bei Kahlfrost mit Reisig vor Wintersonne schützen."]]),
P("azalee","Japanische Azalee","Rhododendron obtusum-Hybriden","Sträucher","B","Halbschatten",3,"winterhart","Kompakt, im Mai über und über mit Blüten bedeckt. Braucht sauren, humosen, feuchten Boden.",[
 ["pflege","05-25","06-25","Nach der Blüte leicht in Form schneiden oder Verblühtes auszupfen."],
 ["duengen","03-20","04-30","Rhododendrondünger und Rindenmulch."],
 ["schutz","12-01","02-28","Vor Wintersonne schützen, an frostfreien Tagen gießen."]]),
P("zwergmispel","Teppich-Zwergmispel","Cotoneaster dammeri","Sträucher","L","Halbschatten",1,"voll winterhart","Immergrüner Bodendecker für Böschungen, rote Beeren im Herbst.",[
 ["schnitt","03-01","04-15","Ränder einkürzen, verkahlte Stellen zurückschneiden."]]),
P("strauchpfingstrose","Strauch-Pfingstrose","Paeonia × suffruticosa","Sträucher","B","Sonne",2,"winterhart","Verholzende Pfingstrose mit riesigen Blüten im Mai. Wird sehr alt und mag keinen Standortwechsel.",[
 ["pflege","05-25","06-25","Verblühtes abschneiden, Samenstände entfernen."],
 ["schnitt","03-01","03-31","Nur erfrorene oder tote Triebspitzen bis zur ersten gesunden Knospe entfernen."],
 ["duengen","03-15","04-15","Kompost und etwas Kalk."]]),
P("rambler","Ramblerrose (einmalblühend)","Rosa (Rambler)","Rosen","B","Sonne",2,"voll winterhart","Sehr wüchsig, klettert in Bäume und Pergolen. Blüht einmal im Juni am Vorjahrestrieb.",[
 ["schnitt","07-20","08-31","Nach der Blüte nur auslichten: einige alte Triebe bodennah entfernen, junge Triebe anbinden. Kein Frühjahrsschnitt."],
 ["duengen","03-25","04-30","Rosendünger oder Kompost."]]),
P("kletterhortensie","Kletterhortensie","Hydrangea petiolaris","Kletterpflanzen","B","Schatten",2,"voll winterhart","Klettert mit Haftwurzeln an Wänden und Bäumen, auch auf der Nordseite. Braucht einige Jahre bis zur ersten Blüte.",[
 ["schnitt","06-25","07-31","Nach der Blüte zu lange und abstehende Triebe einkürzen."],
 ["duengen","04-01","05-15","Kompost oder Hortensiendünger."]]),
P("geissblatt","Geißblatt","Lonicera × heckrottii u. a.","Kletterpflanzen","B","Halbschatten",2,"voll winterhart","Duftende Röhrenblüten, besonders abends. Wurzeln im Schatten, Triebe in der Sonne.",[
 ["schnitt","03-01","03-31","Ausgeblühte und verkahlte Triebe einkürzen, alle paar Jahre alte Triebe bodennah herausnehmen."],
 ["pflege","05-01","06-30","Auf Blattläuse kontrollieren, befallene Spitzen abschneiden."]]),
P("wilderwein","Wilder Wein","Parthenocissus tricuspidata","Kletterpflanzen","L","Sonne",2,"voll winterhart","Selbstklimmer mit Haftscheiben, flammend rote Herbstfärbung. Sehr wüchsig.",[
 ["schnitt","07-01","08-31","Von Fenstern, Dachrinnen und Ziegeln zurückschneiden."],
 ["schnitt","02-01","03-15","Kräftiger Rückschnitt im Winter, falls er zu groß wird."]]),
P("trompetenblume","Trompetenblume","Campsis radicans","Kletterpflanzen","B","Sonne",2,"winterhart, braucht Wärme","Orange Trompetenblüten im Hochsommer am neuen Holz. Braucht einen warmen, geschützten Platz.",[
 ["schnitt","02-15","03-31","Alle Seitentriebe des Vorjahres auf 2–4 Augen zurückschneiden (Zapfenschnitt)."],
 ["schutz","11-15","12-15","Junge Pflanzen am Fuß mit Laub schützen."]]),
P("clematis2","Clematis (Gruppe 2, großblumig)","Clematis-Hybriden ('Nelly Moser', 'The President' u. a.)","Kletterpflanzen","B","Sonne",2,"voll winterhart","Erste Blüte im Mai und Juni am alten Holz, zweite Blüte im Spätsommer am neuen. Clematiswelke kann einzelne Triebe welken lassen.",[
 ["schnitt","02-20","03-31","Nur leicht einkürzen: Triebspitzen bis zum ersten kräftigen Knospenpaar, totes Holz entfernen."],
 ["schnitt","06-25","07-20","Nach der ersten Blüte Verblühtes mit einem Blattpaar abschneiden, fördert die Nachblüte."],
 ["duengen","04-01","06-30","Organischer Dünger im April und Juni, Fuß mulchen."]]),

/* ---- Erweiterung: Stauden ---- */
P("phlox","Flammenblume / Hoher Phlox","Phlox paniculata","Stauden","B","Sonne",3,"voll winterhart","Duftende Blütendolden im Hochsommer. Anfällig für Mehltau, wenn er zu trocken und eng steht.",[
 ["duengen","04-01","05-31","Kompost und organischer Volldünger, Starkzehrer."],
 ["pflege","06-01","08-31","Bei Trockenheit durchdringend gießen, nie über das Laub. Mehltaubefallene Blätter entfernen."],
 ["pflege","07-20","08-31","Verblühte Dolden abschneiden, oft folgt eine Nachblüte."],
 ["schnitt","10-15","11-30","Bodennah zurückschneiden."],
 ["teilen","03-15","04-30","Alle 4–5 Jahre teilen, nur die kräftigen Randstücke neu setzen."]]),
P("margerite","Sommermargerite","Leucanthemum × superbum","Stauden","B","Sonne",2,"voll winterhart","Große weiße Blüten im Sommer. Kurzlebig, wenn sie nicht geteilt wird.",[
 ["schnitt","07-15","08-10","Nach der Hauptblüte bodennah zurückschneiden, dann blüht sie im Herbst erneut."],
 ["teilen","03-25","04-30","Alle 3 Jahre teilen."]]),
P("frauenmantel","Frauenmantel","Alchemilla mollis","Stauden","L","Halbschatten",2,"voll winterhart","Samtiges Laub, an dem Tautropfen perlen, gelbgrüne Blütenwolken. Sät sich stark aus.",[
 ["schnitt","07-01","07-31","Nach der Blüte bodennah abschneiden, bevor er sich aussät. Treibt frisch nach."]]),
P("akelei","Akelei","Aquilegia","Stauden","B","Halbschatten",2,"voll winterhart","Zierliche Frühsommerblüten, kurzlebig, erhält sich durch Selbstaussaat.",[
 ["pflege","06-15","07-15","Samenstände stehen lassen, wenn sie sich aussäen soll, sonst abschneiden."],
 ["schnitt","07-15","08-15","Unschönes Laub bodennah abschneiden, es treibt frisch nach."]]),
P("bartiris","Bart-Iris / Schwertlilie","Iris barbata","Stauden","B","Sonne",1,"voll winterhart","Prachtvolle Blüten im Mai und Juni. Das Rhizom muss oben in der Sonne liegen, nie mit Erde oder Mulch bedecken.",[
 ["pflege","06-15","07-15","Verblühte Stiele bodennah abschneiden."],
 ["teilen","07-15","08-31","Alle 3–4 Jahre: Horst ausgraben, junge Rhizomstücke abtrennen, Laub fächerförmig auf 15 cm kürzen, flach wieder einsetzen."],
 ["duengen","03-15","04-15","Wenig, stickstoffarm. Etwas Kalium fördert die Blüte."]]),
P("lupine","Lupine","Lupinus polyphyllus","Stauden","B","Sonne",2,"voll winterhart","Hohe bunte Blütenkerzen im Juni. Mag keinen Kalk, ist kurzlebig.",[
 ["schnitt","06-25","07-20","Verblühte Kerzen vor der Samenbildung abschneiden, das bringt eine Nachblüte."],
 ["pflege","04-15","06-15","Auf Lupinenläuse (grau, wachsig) und Schnecken kontrollieren."]]),
P("schafgarbe","Schafgarbe","Achillea filipendulina / A. millefolium","Stauden","B","Sonne",1,"voll winterhart","Flache Blütenteller im Sommer, sehr trockenheitsverträglich und insektenfreundlich.",[
 ["pflege","07-15","08-31","Verblühte Dolden abschneiden für Nachblüte."],
 ["schnitt","03-01","03-31","Alte Stängel bodennah entfernen."],
 ["teilen","03-25","04-30","Alle 3–4 Jahre teilen."]]),
P("steppensalbei","Steppensalbei","Salvia nemorosa","Stauden","B","Sonne",1,"voll winterhart","Blauviolette Blütenkerzen ab Juni, Bienenweide. Mit Rückschnitt Blüte bis in den Herbst.",[
 ["schnitt","06-25","07-20","Nach der ersten Blüte handbreit über dem Boden abschneiden, zweite Blüte im Spätsommer."],
 ["schnitt","03-01","03-31","Alte Triebe bodennah schneiden."]]),
P("maedchenauge","Mädchenauge","Coreopsis verticillata","Stauden","B","Sonne",1,"voll winterhart","Feines Laub, unzählige gelbe Sternblüten von Juni bis September.",[
 ["pflege","07-15","08-15","Nach dem ersten Blütenflor mit der Heckenschere um ein Drittel einkürzen."],
 ["schnitt","03-01","03-31","Bodennah zurückschneiden."]]),
P("rudbeckie","Sonnenhut, gelb","Rudbeckia fulgida 'Goldsturm'","Stauden","B","Sonne",2,"voll winterhart","Goldgelbe Blüten mit dunkler Mitte von August bis Oktober.",[
 ["schnitt","03-01","03-31","Samenstände über Winter stehen lassen, im März bodennah schneiden."],
 ["teilen","03-25","04-30","Alle 4 Jahre teilen."]]),
P("herbstaster","Herbstaster","Symphyotrichum novae-angliae / novi-belgii","Stauden","B","Sonne",2,"voll winterhart","Blütenwolken im September und Oktober, wichtige späte Insektennahrung. Glattblattastern neigen zu Mehltau.",[
 ["pflege","05-20","06-10","Um ein Drittel einkürzen, dann wird sie standfester (optional)."],
 ["pflege","07-01","09-15","Bei Trockenheit gießen, Mehltaubefall entfernen."],
 ["schnitt","03-01","03-31","Stängel bodennah schneiden."],
 ["teilen","04-01","04-30","Alle 3 Jahre teilen, sonst verkahlt die Mitte."]]),
P("purpurgloeckchen","Purpurglöckchen","Heuchera","Stauden","L","Halbschatten",2,"winterhart","Farbiges Laub in Rot, Bernstein oder Silber. Friert sich im Winter gern aus dem Boden.",[
 ["pflege","03-01","03-31","Hochgefrorene Pflanzen wieder andrücken, alte Blätter entfernen."],
 ["teilen","04-01","04-30","Verkahlte, holzige Pflanzen teilen und tiefer setzen."]]),
P("bergenie","Bergenie","Bergenia cordifolia","Stauden","L","Halbschatten",1,"voll winterhart","Große, ledrige, wintergrüne Blätter, rosa Blüten im April. Sehr robust.",[
 ["pflege","03-01","03-31","Braune und zerfressene Blätter entfernen."],
 ["teilen","08-15","09-15","Bei Bedarf teilen, Rhizomstücke flach einsetzen."]]),
P("elfenblume","Elfenblume","Epimedium","Stauden","L","Schatten",1,"voll winterhart","Bodendecker für trockenen Schatten unter Gehölzen, zarte Blüten im April.",[
 ["schnitt","02-15","03-15","Altes Laub bodennah abschneiden, bevor die Blüten erscheinen. So stehen sie frei."]]),
P("traenendesherz","Tränendes Herz","Lamprocapnos spectabilis","Stauden","B","Halbschatten",2,"voll winterhart","Herzförmige Blüten im Mai. Zieht nach der Blüte im Sommer ein, das ist normal.",[
 ["pflege","04-01","04-30","Austrieb bei Spätfrost mit Vlies schützen."],
 ["pflege","07-01","07-31","Eingezogenes Laub entfernen, Lücke mit Sommerblumen füllen."],
 ["teilen","09-15","10-15","Nur bei Bedarf teilen, sie mag Ruhe."]]),
P("glockenblume","Glockenblume","Campanula persicifolia / C. portenschlagiana","Stauden","B","Halbschatten",2,"voll winterhart","Hohe und polsterbildende Arten, Blüte im Juni und Juli.",[
 ["schnitt","07-15","08-10","Nach der Blüte zurückschneiden, oft folgt eine Nachblüte."],
 ["pflege","04-01","06-15","Schnecken kontrollieren."]]),
P("nelke","Federnelke / Pfingstnelke","Dianthus plumarius / D. gratianopolitanus","Stauden","B","Sonne",1,"winterhart","Duftende Blüten über blaugrünen Polstern. Will Sonne, Kalk und Trockenheit.",[
 ["schnitt","07-01","07-31","Nach der Blüte Blütenstiele samt etwas Laub einkürzen, hält die Polster dicht."]]),
P("ehrenpreis","Ähren-Ehrenpreis","Veronica spicata","Stauden","B","Sonne",1,"voll winterhart","Schlanke blaue Ähren im Sommer, gut für Bienen.",[
 ["pflege","07-20","08-20","Verblühte Ähren abschneiden, oft Nachblüte."],
 ["schnitt","03-01","03-31","Bodennah zurückschneiden."]]),
P("fingerhut","Fingerhut","Digitalis purpurea","Stauden","B","Halbschatten",2,"winterhart, zweijährig","Blüht im zweiten Jahr im Juni und stirbt danach meist ab, sät sich aber aus. Stark giftig.",[
 ["pflege","07-01","07-31","Samenstände für Aussaat stehen lassen oder abschneiden, wenn er sich nicht ausbreiten soll."],
 ["aussaat","06-01","07-15","Direktsaat für das übernächste Jahr: Lichtkeimer, Samen nur andrücken."]]),
P("stockrose","Stockrose","Alcea rosea","Stauden","B","Sonne",2,"winterhart, kurzlebig","Bis 2 m hohe Blütenstängel im Sommer. Malvenrost (orange Pusteln unter den Blättern) ist häufig.",[
 ["pflege","05-15","08-31","Untere, rostige Blätter laufend entfernen und im Restmüll entsorgen."],
 ["schnitt","09-01","09-30","Nach der Blüte abschneiden, das verlängert die Lebensdauer. Samen bei Bedarf vorher ernten."],
 ["aussaat","06-01","07-31","Direktsaat für Blüte im nächsten Jahr."]]),
P("astilbe","Prachtspiere","Astilbe","Stauden","B","Halbschatten",3,"voll winterhart","Federige Blütenrispen in Rosa, Rot und Weiß. Braucht konstant feuchten Boden.",[
 ["pflege","06-01","08-31","Nie austrocknen lassen, mulchen."],
 ["schnitt","03-01","03-31","Die dekorativen Samenstände bis zum Frühjahr stehen lassen, dann bodennah schneiden."],
 ["teilen","03-25","04-30","Alle 3–4 Jahre teilen."]]),
P("sterndolde","Sterndolde","Astrantia major","Stauden","B","Halbschatten",3,"voll winterhart","Filigrane Sternblüten im Frühsommer, lange haltbar in der Vase.",[
 ["schnitt","07-01","07-31","Nach der Blüte zurückschneiden, oft Nachblüte."],
 ["teilen","03-25","04-30","Bei Bedarf teilen."]]),
P("indianernessel","Indianernessel","Monarda didyma","Stauden","B","Sonne",3,"voll winterhart","Aromatisches Laub, quirlige Blüten im Hochsommer. Mehltaugefährdet bei Trockenheit.",[
 ["pflege","06-15","08-31","Gleichmäßig feucht halten, Mehltaublätter entfernen."],
 ["schnitt","03-01","03-31","Bodennah zurückschneiden."],
 ["teilen","04-01","04-30","Alle 3 Jahre teilen, die Mitte verkahlt."]]),
P("sonnenbraut","Sonnenbraut","Helenium","Stauden","B","Sonne",3,"voll winterhart","Kupfer-, Rot- und Gelbtöne im Spätsommer.",[
 ["pflege","05-20","06-10","Um ein Drittel einkürzen, macht sie standfest (optional)."],
 ["schnitt","03-01","03-31","Bodennah zurückschneiden."],
 ["teilen","04-01","04-30","Alle 3 Jahre teilen."]]),
P("polsterphlox","Polsterphlox","Phlox subulata","Stauden","B","Sonne",1,"voll winterhart","Blütenteppiche im April und Mai für Steingarten und Mauerkronen.",[
 ["schnitt","05-20","06-15","Nach der Blüte um ein Drittel einkürzen, hält die Polster dicht."]]),
P("blaukissen","Blaukissen","Aubrieta","Stauden","B","Sonne",1,"voll winterhart","Violette Polster im Frühling, ideal für Mauern.",[
 ["schnitt","05-15","06-15","Nach der Blüte kräftig einkürzen, sonst verkahlt es."]]),
P("schleifenblume","Immergrüne Schleifenblume","Iberis sempervirens","Stauden","B","Sonne",1,"voll winterhart","Weiße Polster im April und Mai, wintergrün.",[
 ["schnitt","05-25","06-20","Nach der Blüte um ein Drittel zurückschneiden."]]),
P("farn","Wurmfarn","Dryopteris filix-mas","Stauden","L","Schatten",2,"voll winterhart","Robuster heimischer Farn für Schattenplätze.",[
 ["schnitt","03-01","04-10","Alte Wedel bodennah abschneiden, bevor die neuen sich entrollen."]]),
P("lavendelheide","Lavendelheide","Pieris japonica","Sträucher","B","Halbschatten",2,"winterhart","Immergrün mit roten Austrieben und Blütenrispen im Frühling. Saurer Boden nötig.",[
 ["pflege","05-01","05-31","Verblühtes ausschneiden."],
 ["schutz","12-01","02-28","Vor Wintersonne schützen."]]),
P("blauschwingel","Blauschwingel","Festuca glauca","Gräser","L","Sonne",1,"voll winterhart","Kompakte blaue Horste für trockene, sonnige Plätze.",[
 ["pflege","03-15","04-15","Abgestorbene Halme mit den Fingern auskämmen, nicht zurückschneiden."],
 ["teilen","04-01","04-30","Alle 3 Jahre teilen, sonst verkahlt die Mitte."]]),
P("federgras","Federgras / Engelshaar","Stipa tenuissima","Gräser","L","Sonne",1,"winterhart","Feine, im Wind wogende Halme. Kurzlebig, sät sich aus.",[
 ["pflege","03-15","04-15","Alte Halme auskämmen, nicht zurückschneiden."]]),
P("reitgras","Reitgras 'Karl Foerster'","Calamagrostis × acutiflora","Gräser","L","Sonne",2,"voll winterhart","Straff aufrecht, sehr früh im Austrieb, steht den ganzen Winter.",[
 ["schnitt","02-15","03-15","Früher als andere Gräser auf 10–15 cm zurückschneiden, es treibt schon im März."]]),
P("japanwaldgras","Japan-Waldgras","Hakonechloa macra","Gräser","L","Halbschatten",2,"winterhart","Überhängende, oft goldgelbe Halme, schön im Halbschatten und im Topf.",[
 ["schnitt","03-15","04-15","Bodennah zurückschneiden."],
 ["schutz","11-01","11-30","Im Topf frostgeschützt stellen."]]),

/* ---- Erweiterung: Zwiebeln & Knollen ---- */
P("schneegloeckchen","Schneeglöckchen","Galanthus nivalis","Zwiebeln & Knollen","W","Halbschatten",2,"voll winterhart","Erste Blüte des Jahres, verwildert unter Gehölzen. Lässt sich am besten im grünen Zustand teilen.",[
 ["teilen","03-01","04-10","Direkt nach der Blüte mit Laub teilen und sofort wieder einsetzen (gelingt besser als trockene Zwiebeln)."],
 ["pflanzen","09-15","10-31","Trockene Zwiebeln 5–8 cm tief setzen, möglichst früh im Herbst."]]),
P("traubenhyazinthe","Traubenhyazinthe","Muscari armeniacum","Zwiebeln & Knollen","W","Sonne",1,"voll winterhart","Blaue Blütentrauben im April, verwildert leicht.",[
 ["pflanzen","09-01","10-31","5–8 cm tief in Gruppen setzen."],
 ["teilen","06-15","07-31","Zu dichte Horste nach dem Einziehen teilen."]]),
P("hyazinthe","Hyazinthe","Hyacinthus orientalis","Zwiebeln & Knollen","W","Sonne",1,"winterhart","Stark duftend im April. Blütenstand wird in den Folgejahren lockerer.",[
 ["pflanzen","09-15","11-10","15 cm tief setzen, Handschuhe tragen (Zwiebel reizt die Haut)."],
 ["pflege","04-25","06-10","Verblühtes abschneiden, Laub einziehen lassen."]]),
P("lilie","Gartenlilie","Lilium (Asiatische und Orientalische Hybriden)","Zwiebeln & Knollen","B","Sonne",2,"winterhart","Kopf in der Sonne, Fuß im Schatten. Rote Lilienhähnchen fressen Blätter und Knospen.",[
 ["pflanzen","03-15","04-30","Zwiebeln 15–20 cm tief in durchlässigen Boden setzen, bei Lehm Sand unterlegen."],
 ["pflege","04-15","07-15","Lilienhähnchen (leuchtend rote Käfer) und ihre Larven täglich absammeln."],
 ["duengen","04-15","06-15","Kaliumbetonter Blühdünger."],
 ["pflege","08-01","09-15","Verblühtes abschneiden, Stängel stehen lassen, bis er gelb ist."]]),
P("kaiserkrone","Kaiserkrone","Fritillaria imperialis","Zwiebeln & Knollen","W","Sonne",1,"winterhart","Imposante Blütenkrone im April. Der Geruch soll Wühlmäuse vertreiben.",[
 ["pflanzen","08-15","09-30","20 cm tief und leicht schräg setzen, damit kein Wasser in der Zwiebelmitte steht. Sand unterlegen."],
 ["pflege","05-01","06-30","Verblühtes abschneiden, Laub einziehen lassen."]]),
P("gladiole","Gladiole","Gladiolus","Zwiebeln & Knollen","B","Sonne",2,"nicht winterhart","Hohe Blütenähren im Sommer. Knollen werden frostfrei überwintert.",[
 ["auspflanzen","04-20","05-31","Knollen 10–15 cm tief setzen, gestaffelt alle 2 Wochen für lange Blütezeit."],
 ["schutz","10-01","10-31","Wenn das Laub gelb wird, Knollen ausgraben, Laub abschneiden, trocknen und kühl und trocken lagern."]]),
P("canna","Blumenrohr","Canna indica","Zwiebeln & Knollen","B","Sonne",3,"nicht winterhart","Tropisch wirkend mit großen Blättern und leuchtenden Blüten. Starkzehrer.",[
 ["auspflanzen","05-15","06-05","Nach den Eisheiligen auspflanzen, im März im Haus vortreiben ist möglich."],
 ["duengen","06-01","08-31","Alle 2 Wochen Flüssigdünger, viel gießen."],
 ["schutz","10-15","11-10","Nach dem ersten leichten Frost Stängel auf 15 cm kürzen, Rhizome ausgraben, in trockener Erde frostfrei lagern."]]),
P("schneestolz","Schneestolz","Scilla luciliae (Chionodoxa)","Zwiebeln & Knollen","W","Sonne",1,"voll winterhart","Sternblüten in Blau im März, verwildert gut im Rasen und unter Gehölzen.",[
 ["pflanzen","09-01","10-31","5–8 cm tief in Gruppen setzen."]]),

/* ---- Erweiterung: Sommerblumen ---- */
P("zinnie","Zinnie","Zinnia elegans","Sommerblumen","B","Sonne",2,"einjährig","Leuchtende Schnittblumen von Juli bis Frost. Je mehr geschnitten wird, desto mehr blüht.",[
 ["aussaat","05-15","06-10","Nach den Eisheiligen direkt ins Beet säen, 1 cm tief, später auf 25 cm vereinzeln."],
 ["pflege","07-01","10-15","Laufend Blüten schneiden oder Verblühtes entfernen."]]),
P("kosmee","Schmuckkörbchen / Kosmee","Cosmos bipinnatus","Sommerblumen","B","Sonne",1,"einjährig","Luftige Blüten bis zum Frost, mager halten, sonst nur Laub.",[
 ["aussaat","05-10","06-05","Direkt ins Beet säen, kaum düngen."],
 ["pflege","07-15","10-15","Verblühtes abschneiden."]]),
P("sonnenblume","Sonnenblume","Helianthus annuus","Sommerblumen","F","Sonne",2,"einjährig","Einjährig, Vogelfutter im Herbst. Junge Pflanzen vor Schnecken schützen.",[
 ["aussaat","04-25","05-31","2–3 cm tief direkt säen, 40 cm Abstand."],
 ["pflege","05-15","06-30","Junge Pflanzen vor Schnecken schützen, hohe Sorten anbinden."]]),
P("ringelblume","Ringelblume","Calendula officinalis","Sommerblumen","B","Sonne",1,"einjährig","Unkomplizierte Heil- und Gartenpflanze, sät sich selbst aus.",[
 ["aussaat","03-25","05-15","Direkt ins Beet säen."],
 ["pflege","06-15","09-30","Verblühtes abschneiden, Blüten für Salbe ernten."]]),
P("kapuzinerkresse","Kapuzinerkresse","Tropaeolum majus","Sommerblumen","B","Sonne",2,"einjährig","Rankt oder kriecht, Blüten und Blätter sind essbar. Lockt Blattläuse weg von anderen Pflanzen.",[
 ["aussaat","05-10","06-05","2 cm tief direkt säen, nicht düngen."],
 ["ernte","06-15","10-15","Blüten und junge Blätter für Salat ernten."]]),
P("tagetes","Studentenblume","Tagetes patula","Sommerblumen","B","Sonne",2,"einjährig","Robuster Dauerblüher, wirkt gegen Nematoden im Boden. Schnecken mögen sie sehr.",[
 ["auspflanzen","05-15","06-10","Nach den Eisheiligen pflanzen."],
 ["pflege","06-15","10-01","Verblühtes auszupfen."]]),
P("fleissigeslieschen","Fleißiges Lieschen","Impatiens walleriana","Sommerblumen","B","Schatten",3,"einjährig","Dauerblüher für Schattenkästen und -beete.",[
 ["auspflanzen","05-15","06-10","Nach den Eisheiligen in den Schatten pflanzen."],
 ["duengen","06-01","09-15","Alle 2 Wochen Flüssigdünger."]]),
P("begonie","Eisbegonie / Knollenbegonie","Begonia","Sommerblumen","B","Halbschatten",2,"nicht winterhart","Blüht bis zum Frost im Halbschatten. Knollenbegonien lassen sich überwintern.",[
 ["auspflanzen","05-15","06-10","Nach den Eisheiligen pflanzen."],
 ["duengen","06-01","09-15","Alle 2 Wochen Blühdünger."],
 ["schutz","10-01","10-20","Knollenbegonien vor Frost ausgraben, trocknen und bei 8–10 °C in trockenem Torfersatz lagern."]]),
P("verbene","Verbene","Verbena-Hybriden / Verbena bonariensis","Sommerblumen","B","Sonne",1,"einjährig","Hängend für Kästen oder als hohe Patagonische Verbene im Beet, Schmetterlingsmagnet.",[
 ["auspflanzen","05-15","06-10","Nach den Eisheiligen pflanzen."],
 ["pflege","07-01","09-30","Verblühtes regelmäßig entfernen."]]),
P("loewenmaeulchen","Löwenmäulchen","Antirrhinum majus","Sommerblumen","B","Sonne",2,"einjährig","Bunte Blütenkerzen, vertragen leichten Frost.",[
 ["auspflanzen","04-25","05-31","Vorgezogene Pflanzen setzen, leichte Fröste machen ihnen wenig."],
 ["schnitt","07-15","08-10","Nach der ersten Blüte um ein Drittel einkürzen, dann zweite Blüte."]]),

/* ---- Erweiterung: Kübelpflanzen ---- */
P("fuchsie","Fuchsie","Fuchsia-Hybriden","Kübelpflanzen","B","Halbschatten",3,"nicht winterhart (außer Freilandfuchsien)","Hängende Blüten von Mai bis Frost, ideal im Halbschatten.",[
 ["auspflanzen","05-15","06-05","Nach den Eisheiligen ins Freie."],
 ["duengen","05-20","08-31","Wöchentlich Flüssigdünger."],
 ["schutz","10-10","10-31","Vor Frost einräumen, um die Hälfte zurückschneiden, hell und kühl (5–10 °C) oder dunkel bei 5 °C überwintern."]]),
P("engelstrompete","Engelstrompete","Brugmansia","Kübelpflanzen","B","Sonne",3,"nicht winterhart","Riesige duftende Trompetenblüten. Stark giftig. Großer Wasser- und Nährstoffbedarf.",[
 ["auspflanzen","05-15","06-05","Nach den Eisheiligen ins Freie, windgeschützt."],
 ["duengen","05-20","08-31","Zweimal pro Woche düngen, im Sommer täglich gießen."],
 ["schutz","10-10","10-31","Vor Frost auf 50–80 cm über der Gabelung zurückschneiden und hell bei 8–12 °C oder dunkel bei 5 °C überwintern."]]),
P("agapanthus","Schmucklilie / Agapanthus","Agapanthus","Kübelpflanzen","B","Sonne",2,"bedingt winterhart","Blaue Blütenbälle im Sommer. Blüht am besten, wenn der Topf eng ist.",[
 ["auspflanzen","04-20","05-20","Ab Ende April ins Freie, bei Spätfrost schützen."],
 ["duengen","05-01","07-31","Alle 2 Wochen Kübelpflanzendünger, ab August nicht mehr."],
 ["schutz","10-20","11-15","Hell und kühl (5–10 °C) überwintern, kaum gießen. Laubabwerfende Sorten auch dunkel."]]),
P("margeritenstamm","Strauchmargerite","Argyranthemum frutescens","Kübelpflanzen","B","Sonne",3,"nicht winterhart","Weißer oder rosa Dauerblüher im Kübel, oft als Stämmchen.",[
 ["auspflanzen","05-01","05-31","Ab Mai ins Freie, verträgt leichten Frost kurz."],
 ["duengen","05-15","08-31","Wöchentlich Flüssigdünger, viel gießen."],
 ["schnitt","07-15","08-10","Nach dem ersten Blütenflor um ein Drittel einkürzen."],
 ["schutz","10-10","10-31","Hell bei 5–10 °C überwintern."]]),
P("wandelroeschen","Wandelröschen","Lantana camara","Kübelpflanzen","B","Sonne",2,"nicht winterhart","Blüten wechseln die Farbe beim Aufblühen. Giftig.",[
 ["schnitt","03-01","03-31","Vor dem Ausräumen um die Hälfte zurückschneiden."],
 ["duengen","05-15","08-31","Wöchentlich Flüssigdünger."],
 ["schutz","10-05","10-31","Hell bei 8–12 °C überwintern."]]),
P("zitrone","Zitronenbäumchen","Citrus limon","Kübelpflanzen","F","Sonne",2,"nicht winterhart","Blüht und fruchtet gleichzeitig. Mag kalkarmes Wasser und gleichmäßige Feuchte.",[
 ["auspflanzen","05-01","05-31","Ab Mai ins Freie, langsam an die Sonne gewöhnen."],
 ["duengen","04-01","09-30","Wöchentlich Zitrusdünger."],
 ["schnitt","03-01","03-31","Vor dem Austrieb leicht auslichten."],
 ["schutz","10-10","11-05","Bei unter 5 °C einräumen, hell bei 5–12 °C überwintern."]]),
P("hortensie-topf","Hortensie im Kübel","Hydrangea macrophylla (Topf)","Kübelpflanzen","B","Halbschatten",3,"im Topf frostempfindlich","Wie die Bauernhortensie, im Topf aber stärker frostgefährdet und durstiger.",[
 ["duengen","04-01","07-31","Alle 2 Wochen Hortensiendünger."],
 ["pflege","05-15","09-15","Täglich gießen, nie austrocknen lassen."],
 ["schutz","11-01","11-30","Kübel einpacken und geschützt stellen oder hell und frostfrei bei 2–8 °C überwintern."]]),
P("buchskugel-topf","Buchs- oder Ilexkugel im Topf","Buxus / Ilex crenata","Kübelpflanzen","L","Halbschatten",2,"winterhart, Topf schützen","Klassische Form im Topf. Ilex crenata ist die zünslerfreie Alternative zu Buchs.",[
 ["schnitt","05-25","06-25","Formschnitt bei bedecktem Himmel."],
 ["duengen","04-01","05-15","Langzeitdünger."],
 ["schutz","12-01","02-28","Topf einpacken, an frostfreien Tagen gießen."]]),

/* ---- Erweiterung: Kräuter ---- */
P("oregano","Oregano","Origanum vulgare","Kräuter","L","Sonne",1,"voll winterhart","Würzkraut und Bienenweide, mag es trocken und mager.",[
 ["ernte","06-01","08-31","Kurz vor oder während der Blüte ernten, dann ist das Aroma am stärksten."],
 ["schnitt","03-15","04-15","Alte Triebe bodennah abschneiden."]]),
P("zitronenmelisse","Zitronenmelisse","Melissa officinalis","Kräuter","L","Halbschatten",2,"voll winterhart","Erfrischendes Aroma, sät sich stark aus.",[
 ["ernte","05-01","06-30","Vor der Blüte ernten."],
 ["schnitt","06-25","07-15","Kräftig zurückschneiden, bevor sie blüht und sich aussät. Treibt frisch nach."]]),
P("basilikum","Basilikum","Ocimum basilicum","Kräuter","L","Sonne",2,"einjährig, kälteempfindlich","Braucht Wärme. Unter 10 °C leidet er.",[
 ["auspflanzen","05-20","06-15","Erst bei warmen Nächten ins Freie."],
 ["ernte","06-15","09-15","Immer ganze Triebspitzen über einem Blattpaar abschneiden, nicht einzelne Blätter."]]),
P("liebstoeckel","Liebstöckel","Levisticum officinale","Kräuter","L","Halbschatten",2,"voll winterhart","Maggikraut, wird groß. Eine Pflanze reicht.",[
 ["ernte","05-01","08-31","Junge Blätter laufend ernten."],
 ["schnitt","06-25","07-15","Blütenstängel abschneiden, damit die Blätter zart bleiben."]]),
P("petersilie","Petersilie","Petroselinum crispum","Kräuter","L","Halbschatten",3,"zweijährig","Keimt langsam (3–4 Wochen). Nicht nach sich selbst oder anderen Doldenblütlern säen.",[
 ["aussaat","04-01","05-31","Direkt säen, bis zur Keimung feucht halten."],
 ["ernte","06-01","11-15","Äußere Stängel bodennah ernten, Herz stehen lassen."]]),

/* ---- Erweiterung: Obst ---- */
P("birnbaum","Birnbaum","Pyrus communis","Obst","F","Sonne",2,"voll winterhart","Wächst steiler als der Apfel. Gitterrost (orange Flecken) kommt von Wacholder in der Nähe.",[
 ["schnitt","01-15","03-15","Winterschnitt an frostfreien Tagen: steile Triebe flacher binden oder entfernen, Krone auslichten."],
 ["schnitt","07-15","08-15","Sommerschnitt: Wasserschosse entfernen."],
 ["ernte","08-15","10-15","Pflücken, wenn sich die Frucht leicht vom Zweig löst. Lagerbirnen nachreifen lassen."],
 ["duengen","03-15","04-30","Kompost auf die Baumscheibe."]]),
P("heidelbeere","Kulturheidelbeere","Vaccinium corymbosum","Obst","F","Sonne",3,"voll winterhart","Braucht sauren Boden (pH 4–5), am besten im Hochbeet oder Kübel mit Moorbeeterde. Mit Regenwasser gießen.",[
 ["duengen","04-01","05-31","Rhododendron- oder Heidelbeerdünger, nie Kalk oder Kompost."],
 ["ernte","07-01","08-31","Mehrmals durchpflücken, nur vollständig blaue Beeren."],
 ["schnitt","02-15","03-31","Älteste, vergreiste Triebe bodennah entfernen, ab dem 4. Standjahr."]]),
P("stachelbeere","Stachelbeere","Ribes uva-crispa","Obst","F","Sonne",2,"voll winterhart","Mehltauresistente Sorten wählen. Trägt am 1- bis 3-jährigen Holz.",[
 ["ernte","06-20","07-31","Für Kuchen grün, zum Naschen vollreif ernten."],
 ["schnitt","07-20","08-31","Nach der Ernte alte Triebe bodennah entfernen, Strauch luftig halten."],
 ["duengen","03-15","04-15","Beerendünger, Mulch."]]),
P("brombeere","Brombeere","Rubus fruticosus (Kultursorten)","Obst","F","Sonne",2,"winterhart","Trägt an den Ruten des Vorjahres. Dornenlose Sorten sind angenehmer.",[
 ["ernte","07-20","09-30","Beeren ernten, wenn sie tiefschwarz sind und sich leicht lösen."],
 ["schnitt","09-15","10-31","Abgetragene Ruten bodennah abschneiden, 6–8 neue Ruten am Gerüst anbinden."],
 ["duengen","03-15","04-30","Beerendünger und Mulch."]]),
P("feige","Feige","Ficus carica","Obst","F","Sonne",2,"bedingt winterhart","An warmer Hauswand im Rheintal möglich, im Kübel sicherer. Robuste Sorten wie 'Brown Turkey'.",[
 ["schnitt","03-15","04-15","Erfrorene Triebe entfernen, Krone auslichten."],
 ["ernte","08-15","10-15","Ernten, wenn die Frucht weich ist und am Stiel leicht hängt."],
 ["schutz","11-01","11-30","Im Beet mit Vlies und Laub am Fuß schützen, Kübel kühl und frostfrei einräumen."]]),
P("rhabarber","Rhabarber","Rheum rhabarbarum","Obst","L","Sonne",3,"voll winterhart","Starkzehrer. Nach Johanni (24. Juni) nicht mehr ernten, damit er sich erholt.",[
 ["ernte","04-15","06-24","Stiele herausdrehen, nicht abschneiden. Höchstens ein Drittel der Stiele auf einmal."],
 ["pflege","05-01","06-30","Blütenstängel früh ausbrechen."],
 ["duengen","07-01","07-31","Nach der Ernte kräftig mit Kompost oder Mist versorgen."],
 ["teilen","10-01","11-15","Alle 8–10 Jahre teilen und an neuen Platz setzen."]]),
P("weinrebe","Weinrebe (Tafeltraube)","Vitis vinifera","Obst","F","Sonne",2,"winterhart","Pilzwiderstandsfähige Sorten (PIWI) brauchen kaum Pflanzenschutz.",[
 ["schnitt","01-15","03-15","Winterschnitt: Fruchtruten auf 2 Augen (Zapfen) oder 6–8 Augen (Strecker) kürzen."],
 ["schnitt","06-01","07-31","Sommerschnitt: Geiztriebe ausbrechen, Triebe 2–3 Blätter nach der letzten Traube einkürzen."],
 ["ernte","09-01","10-15","Ernten, wenn die Kerne braun sind und die Beeren süß."]]),

/* ---- Erweiterung: Bäume ---- */
P("zierkirsche","Japanische Zierkirsche","Prunus serrulata","Bäume","B","Sonne",2,"voll winterhart","Üppige Blüte im April. Schnittwunden heilen im Sommer am besten.",[
 ["schnitt","07-01","08-15","Nur bei Bedarf nach der Blüte im Sommer auslichten."],
 ["duengen","03-15","04-15","Kompost auf die Baumscheibe."]]),
P("zierapfel","Zierapfel","Malus (Zierformen)","Bäume","B","Sonne",2,"voll winterhart","Blüte im Mai, kleine Äpfel als Vogelfutter bis in den Winter.",[
 ["schnitt","01-15","03-15","Bei Bedarf Krone auslichten, Wasserschosse entfernen."],
 ["duengen","03-15","04-15","Kompost auf die Baumscheibe."]]),
P("kugelahorn","Kugelahorn","Acer platanoides 'Globosum'","Bäume","L","Sonne",2,"voll winterhart","Bleibt kompakt rund, gut für kleine Gärten.",[
 ["schnitt","08-01","09-15","Bei Bedarf im Spätsommer einkürzen. Im Frühjahr blutet er stark."]]),
P("kugelrobinie","Kugelrobinie","Robinia pseudoacacia 'Umbraculifera'","Bäume","L","Sonne",1,"voll winterhart","Hitzeverträglicher Kugelbaum. Holz ist bruchgefährdet, alle paar Jahre einkürzen.",[
 ["schnitt","02-01","03-15","Alle 3–5 Jahre die Krone kräftig einkürzen (Kopfschnitt), sie bleibt sonst nicht rund."]]),
P("holunder","Holunder","Sambucus nigra","Sträucher","F","Halbschatten",2,"voll winterhart","Heimischer Großstrauch, Blüten für Sirup, Beeren gekocht für Gelee (roh giftig).",[
 ["ernte","05-25","06-25","Blütendolden an sonnigen Vormittagen ernten."],
 ["ernte","08-20","09-30","Beerendolden ernten, wenn alle Beeren schwarz sind."],
 ["schnitt","01-15","03-15","Alte Triebe bodennah entfernen, junge kräftige Triebe stehen lassen."]]),
/* ---- Zimmerpflanzen: iv = [Tage Sommerhalbjahr, Tage Winter, Düngen alle x Tage, Gießtipp, Düngen ab Monat, bis Monat] ---- */
P("monstera","Fensterblatt / Monstera","Monstera deliciosa","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart, ab 15 °C","Große geschlitzte Blätter, wächst kräftig und klettert mit Luftwurzeln. Hell, aber ohne pralle Mittagssonne.",[
 ["umtopfen","03-01","04-30","Alle 2–3 Jahre einen Topf größer, Luftwurzeln in die Erde leiten oder an einen Moosstab binden."],
 ["pflege","11-01","02-28","Blätter feucht abwischen und auf Spinnmilben prüfen (feine Gespinste unter den Blättern). Heizungsluft trocknet stark."]],[7,12,14,"Gießen, wenn die oberen 3 cm der Erde trocken sind. Kein Wasser im Übertopf stehen lassen."]),
P("efeutute","Efeutute","Epipremnum aureum","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Robuste Hänge- und Kletterpflanze, verzeiht viel und kommt auch mit wenig Licht aus.",[
 ["umtopfen","03-01","04-30","Alle 2 Jahre in frische Erde setzen."],
 ["schnitt","03-15","05-31","Zu lange Ranken einkürzen. Die Stecklinge bewurzeln im Wasserglas."]],[7,12,14,"Gießen, wenn die Erde zur Hälfte trocken ist. Schlappe Blätter zeigen Durst an."]),
P("philodendron","Philodendron","Philodendron hederaceum u. a.","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Herzförmige Blätter, hängend oder kletternd. Pflegeleicht.",[
 ["umtopfen","03-01","04-30","Alle 2 Jahre umtopfen."],
 ["schnitt","03-15","05-31","Lange Triebe einkürzen, sie verzweigen sich dann."]],[7,12,14,"Gießen, wenn die oberen 3 cm trocken sind."]),
P("geigenfeige","Geigenfeige","Ficus lyrata","Zimmerpflanzen","L","Sonne",2,"nicht winterhart","Große geigenförmige Blätter. Braucht einen sehr hellen Platz und reagiert auf Umstellen und Zugluft mit Blattfall.",[
 ["umtopfen","03-01","04-30","Alle 2–3 Jahre umtopfen."],
 ["pflege","11-01","02-28","Blätter abwischen und die Pflanze alle paar Wochen etwas drehen, damit sie gerade wächst."]],[7,12,14,"Erde oben antrocknen lassen, dann durchdringend gießen."]),
P("birkenfeige","Birkenfeige","Ficus benjamina","Zimmerpflanzen","L","Sonne",2,"nicht winterhart","Klassiker mit kleinen Blättern. Wirft bei Standortwechsel, Zugluft oder Lichtmangel Blätter ab.",[
 ["umtopfen","03-01","04-30","Alle 2–3 Jahre umtopfen."],
 ["schnitt","03-01","04-15","Bei Bedarf in Form schneiden. Der Milchsaft reizt die Haut, Handschuhe tragen."]],[7,10,14,"Mäßig, aber regelmäßig gießen, nie ganz austrocknen lassen."]),
P("gummibaum","Gummibaum","Ficus elastica","Zimmerpflanzen","L","Halbschatten",1,"nicht winterhart","Ledrige, glänzende Blätter, sehr robust.",[
 ["umtopfen","03-01","04-30","Alle 2–3 Jahre umtopfen."],
 ["pflege","11-01","02-28","Blätter feucht abwischen, das hält sie glänzend und schädlingsfrei."]],[10,14,21,"Sparsam gießen, Erde zwischendurch gut abtrocknen lassen."]),
P("zamioculcas","Glücksfeder / Zamioculcas","Zamioculcas zamiifolia","Zimmerpflanzen","L","Schatten",1,"nicht winterhart","Nahezu unverwüstlich, speichert Wasser in den knollenartigen Rhizomen. Auch für dunkle Ecken.",[
 ["umtopfen","03-15","05-15","Erst umtopfen, wenn die Rhizome den Topf ausfüllen oder sprengen."]],[14,28,28,"Sehr sparsam: erst gießen, wenn die Erde ganz trocken ist. Zu viel Wasser ist der häufigste Fehler."]),
P("bogenhanf","Bogenhanf / Sansevieria","Dracaena trifasciata","Zimmerpflanzen","L","Halbschatten",1,"nicht winterhart","Aufrechte, schwertförmige Blätter, sehr genügsam. Gut im Schlafzimmer.",[
 ["umtopfen","03-15","05-15","Alle 3–4 Jahre, wenn der Topf voll ist. Dabei kann man ihn teilen."]],[14,30,28,"Nur gießen, wenn die Erde komplett trocken ist, im Winter fast gar nicht. Kein Wasser in die Blattrosette."]),
P("gruenlilie","Grünlilie","Chlorophytum comosum","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Bildet Kindel an langen Stielen, anspruchslos und schnellwüchsig.",[
 ["umtopfen","03-01","04-30","Jährlich umtopfen, die dicken Wurzeln brauchen Platz."],
 ["pflege","05-01","08-31","Kindel mit Wurzeln abtrennen und in eigene Töpfe setzen."]],[5,10,14,"Gleichmäßig feucht halten, verzeiht aber auch kurze Trockenphasen."]),
P("calathea","Korbmarante / Calathea","Goeppertia (Calathea)","Zimmerpflanzen","L","Schatten",3,"nicht winterhart, ab 18 °C","Gemusterte Blätter, die sich abends aufrichten. Braucht hohe Luftfeuchte, fühlt sich im Bad wohl.",[
 ["umtopfen","03-15","05-15","Alle 2 Jahre in lockere, leicht saure Erde."],
 ["pflege","11-01","02-28","Täglich mit kalkarmem Wasser besprühen oder eine Schale Wasser daneben stellen."]],[4,7,14,"Konstant leicht feucht halten, mit kalkarmem, zimmerwarmem Wasser. Braune Blattränder bedeuten zu trockene Luft."]),
P("strelitzie","Strelitzie / Paradiesvogelblume","Strelitzia reginae / S. nicolai","Zimmerpflanzen","L","Sonne",2,"nicht winterhart","Bananenähnliche Blätter, braucht viel Licht. Im Sommer gern auf Balkon oder Terrasse.",[
 ["umtopfen","03-01","04-30","Nur alle 3 Jahre, sie blüht besser, wenn der Topf eng ist."]],[7,14,14,"Im Sommer reichlich, im Winter sparsam gießen."]),
P("yucca","Yucca-Palme","Yucca elephantipes","Zimmerpflanzen","L","Sonne",1,"nicht winterhart","Kräftiger Stamm mit Blattschopf. Je heller, desto besser.",[
 ["schnitt","03-15","05-15","Zu hohe Stämme kappen, Schnittstelle mit Wundverschluss versiegeln. Sie treibt seitlich neu aus."],
 ["umtopfen","03-15","05-15","Alle 2–3 Jahre in schwere, durchlässige Erde."]],[10,21,21,"Erde zwischen den Wassergaben gut abtrocknen lassen."]),
P("drachenbaum","Drachenbaum","Dracaena marginata / D. fragrans","Zimmerpflanzen","L","Halbschatten",1,"nicht winterhart","Schlanke Stämme mit Blattschöpfen. Braune Spitzen deuten auf trockene Luft oder kalkreiches Wasser.",[
 ["umtopfen","03-15","05-15","Alle 2–3 Jahre umtopfen."],
 ["schnitt","03-15","05-15","Zu hohe Triebe einkürzen, sie verzweigen sich darunter."]],[10,14,21,"Mäßig gießen, Erde oben antrocknen lassen."]),
P("kentia","Kentiapalme","Howea forsteriana","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Elegante Zimmerpalme, kommt mit weniger Licht aus als andere Palmen.",[
 ["umtopfen","04-01","05-31","Nur alle 3–4 Jahre, die Wurzeln sind empfindlich."],
 ["pflege","11-01","02-28","Wedel gelegentlich lauwarm abbrausen."]],[7,12,21,"Gleichmäßig leicht feucht, nie nass."]),
P("goldfruchtpalme","Goldfruchtpalme / Areca","Dypsis lutescens","Zimmerpflanzen","L","Sonne",3,"nicht winterhart","Buschige, hellgrüne Palme. Mag Licht und hohe Luftfeuchte.",[
 ["umtopfen","04-01","05-31","Alle 2–3 Jahre umtopfen."]],[5,10,14,"Feucht halten, aber keine Staunässe. Regelmäßig besprühen."]),
P("bergpalme","Bergpalme","Chamaedorea elegans","Zimmerpflanzen","L","Schatten",2,"nicht winterhart","Kleine, zierliche Palme, kommt mit wenig Licht aus.",[
 ["umtopfen","04-01","05-31","Alle 2–3 Jahre umtopfen."]],[7,12,21,"Leicht feucht halten."]),
P("schwertfarn","Schwertfarn","Nephrolepis exaltata","Zimmerpflanzen","L","Halbschatten",3,"nicht winterhart","Üppiger Farn für helle Bäder. Trockene Luft verträgt er schlecht.",[
 ["umtopfen","03-01","04-30","Jährlich in frische, humose Erde."],
 ["pflege","11-01","02-28","Täglich besprühen, braune Wedel abschneiden."]],[3,6,14,"Nie austrocknen lassen. Im Zweifel lieber öfter und weniger."]),
P("alocasia","Alocasia / Pfeilblatt","Alocasia × amazonica u. a.","Zimmerpflanzen","L","Halbschatten",3,"nicht winterhart, ab 18 °C","Auffällige pfeilförmige Blätter. Mag Wärme und Luftfeuchte, im Winter wirft sie manchmal Blätter ab.",[
 ["umtopfen","04-01","05-31","Alle 1–2 Jahre in lockere Erde."]],[5,10,14,"Gleichmäßig feucht, ohne Staunässe. Im Winter etwas trockener."]),
P("ufopflanze","Ufopflanze / Pilea","Pilea peperomioides","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Runde Blätter an Stielen, bildet viele Ableger.",[
 ["pflege","03-15","08-31","Ableger an der Basis abtrennen und eintopfen."],
 ["umtopfen","03-01","04-30","Jährlich umtopfen."]],[7,12,14,"Gießen, wenn die oberen 2 cm trocken sind. Hängende Blätter zeigen Durst."]),
P("peperomie","Peperomie / Zwergpfeffer","Peperomia","Zimmerpflanzen","L","Halbschatten",1,"nicht winterhart","Kleine Pflanze mit fleischigen Blättern, ideal für Fensterbank und Schreibtisch.",[
 ["umtopfen","03-15","05-15","Alle 2–3 Jahre in einen nur wenig größeren Topf."]],[10,14,21,"Sparsam gießen, die Blätter speichern Wasser."]),
P("schefflera","Strahlenaralie / Schefflera","Schefflera arboricola","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Fingerförmige Blätter, robust und schnittverträglich.",[
 ["schnitt","03-01","04-15","Kahle Triebe einkürzen, sie verzweigt sich dann."],
 ["umtopfen","03-01","04-30","Alle 2 Jahre umtopfen."]],[7,12,14,"Erde oben antrocknen lassen, dann durchdringend gießen."]),
P("dieffenbachie","Dieffenbachie","Dieffenbachia seguine","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Großblättrig und gemustert. Der Pflanzensaft ist giftig.",[
 ["umtopfen","03-15","05-15","Alle 2 Jahre umtopfen, Handschuhe tragen."]],[7,10,14,"Gleichmäßig feucht halten."]),
P("aglaonema","Kolbenfaden","Aglaonema","Zimmerpflanzen","L","Schatten",2,"nicht winterhart","Bunt gemusterte Blätter, sehr schattenverträglich.",[
 ["umtopfen","03-15","05-15","Alle 2–3 Jahre umtopfen."]],[7,12,14,"Erde zwischendurch leicht antrocknen lassen."]),
P("ficus-bonsai","Ficus-Bonsai / Ginseng-Ficus","Ficus microcarpa","Zimmerpflanzen","L","Sonne",3,"nicht winterhart","Kleiner Topf, wenig Erde: trocknet schnell aus. Hell, ohne pralle Mittagssonne.",[
 ["schnitt","04-01","08-31","Neue Triebe nach 6–8 Blättern auf 2 Blätter zurückschneiden."],
 ["umtopfen","03-15","04-30","Alle 2 Jahre in Bonsaierde, Wurzeln dabei um ein Drittel kürzen."]],[3,5,14,"Erde täglich prüfen, nie ganz austrocknen lassen. Am besten tauchen."]),
P("tillandsie","Tillandsie / Luftpflanze","Tillandsia","Zimmerpflanzen","L","Halbschatten",2,"nicht winterhart","Wächst ohne Erde und nimmt Wasser über die Blätter auf.",[],[4,7,30,"Ein- bis zweimal pro Woche besprühen oder alle zwei Wochen 20 Minuten tauchen, danach kopfüber abtropfen lassen."]),

P("aloe","Aloe vera","Aloe vera","Sukkulenten & Kakteen","L","Sonne",1,"nicht winterhart","Sukkulente mit dicken, gelgefüllten Blättern. Braucht einen sonnigen Platz.",[
 ["umtopfen","03-15","05-15","Alle 2–3 Jahre in Kakteenerde, Kindel abtrennen."]],[14,30,30,"Durchdringend gießen, dann ganz abtrocknen lassen. Im Winter kaum Wasser.",4,8]),
P("geldbaum","Geldbaum","Crassula ovata","Sukkulenten & Kakteen","L","Sonne",1,"nicht winterhart","Kleines Bäumchen mit fleischigen Blättern, wird sehr alt.",[
 ["umtopfen","03-15","05-15","Alle 3 Jahre in Kakteenerde, schwere Töpfe verhindern Umkippen."]],[14,30,30,"Sparsam gießen, zwischen den Wassergaben austrocknen lassen.",4,8]),
P("kakteen","Kakteen","Cactaceae","Sukkulenten & Kakteen","L","Sonne",1,"nicht winterhart","Brauchen Sonne und eine kühle, trockene Winterruhe, sonst blühen sie nicht.",[
 ["pflege","11-01","02-28","Winterruhe: hell und kühl (8–12 °C), fast trocken. Das fördert die Blüte."],
 ["umtopfen","03-01","04-15","Alle 2–3 Jahre in Kakteenerde, mit Zeitungspapier oder Handschuhen anfassen."]],[14,40,28,"März bis September alle 2 Wochen durchdringend gießen, im Winter nur alle 4–6 Wochen ein Schluck.",4,8]),
P("echeverie","Echeverie","Echeveria","Sukkulenten & Kakteen","L","Sonne",1,"nicht winterhart","Rosetten in Blaugrün und Rosa. Im Sommer gern draußen.",[
 ["umtopfen","03-15","05-15","Alle 2 Jahre in Kakteenerde."]],[14,30,30,"Nur auf die Erde gießen, nie in die Rosette. Dazwischen austrocknen lassen.",4,8]),
P("elefantenfuss","Elefantenfuß","Beaucarnea recurvata","Sukkulenten & Kakteen","L","Sonne",1,"nicht winterhart","Verdickter Stamm mit Blattschopf, speichert viel Wasser.",[
 ["umtopfen","03-15","05-15","Nur alle 3–4 Jahre, flacher Topf genügt."]],[21,35,30,"Sehr sparsam gießen, lieber zu wenig als zu viel.",4,8]),
P("weihnachtskaktus","Weihnachtskaktus","Schlumbergera","Sukkulenten & Kakteen","B","Halbschatten",2,"nicht winterhart","Blattkaktus, blüht im Dezember. Kein Wüstenkaktus: mag es heller Halbschatten und leicht feucht.",[
 ["pflege","09-01","10-31","Ruhezeit: kühler (um 15 °C) und trockener halten, nur alle 2–3 Wochen gießen. So bildet er Knospen."],
 ["pflege","11-15","12-31","Ab Knospenbildung nicht mehr drehen oder umstellen, sonst wirft er die Knospen ab."],
 ["umtopfen","03-15","04-30","Nach der Blüte alle 2–3 Jahre umtopfen."]],[7,10,21,"Gleichmäßig leicht feucht halten, kalkarmes Wasser."]),
P("kalanchoe","Flammendes Käthchen / Kalanchoe","Kalanchoe blossfeldiana","Sukkulenten & Kakteen","B","Sonne",1,"nicht winterhart","Sukkulenter Dauerblüher in leuchtenden Farben.",[
 ["pflege","09-15","11-15","Für neue Blüten 6 Wochen Kurztag: ab 17 Uhr abdunkeln (Karton darüber)."],
 ["schnitt","03-01","04-15","Verblühte Stiele abschneiden, Pflanze etwas einkürzen."]],[10,14,30,"Sparsam gießen, Staunässe vermeiden."]),

P("phalaenopsis","Schmetterlingsorchidee","Phalaenopsis","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart, 18–25 °C","Die beliebteste Zimmerorchidee, blüht monatelang. Wächst in Rinde statt Erde.",[
 ["umtopfen","04-01","05-31","Alle 2–3 Jahre nach der Blüte in frisches Orchideensubstrat, faule Wurzeln abschneiden."],
 ["pflege","09-15","10-31","Für neue Blütenrispen 3–4 Wochen nachts kühler stellen (16–18 °C)."]],[7,10,21,"Einmal pro Woche 10 Minuten in zimmerwarmes, kalkarmes Wasser tauchen und gut abtropfen lassen. Kein Wasser in den Blattachseln stehen lassen. Verblühte Rispe über dem 2. oder 3. Auge abschneiden."]),
P("anthurie","Flamingoblume / Anthurie","Anthurium andraeanum","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart","Glänzende rote, rosa oder weiße Hochblätter fast das ganze Jahr. Mag Luftfeuchte, gut im Bad.",[
 ["umtopfen","03-15","05-15","Alle 2 Jahre in lockere Orchideen- oder Anthurienerde."]],[7,10,14,"Gleichmäßig leicht feucht, kalkarmes Wasser, häufig besprühen."]),
P("einblatt","Einblatt","Spathiphyllum","Blühende Zimmerpflanzen","B","Schatten",3,"nicht winterhart","Weiße Hüllblätter, kommt mit wenig Licht aus und zeigt Durst deutlich an.",[
 ["umtopfen","03-01","04-30","Jährlich bis alle 2 Jahre umtopfen."],
 ["pflege","05-01","09-30","Verblühte Blütenstiele tief abschneiden."]],[4,7,14,"Feucht halten. Hängende Blätter zeigen Durst, nach dem Gießen erholt es sich schnell."]),
P("usambaraveilchen","Usambaraveilchen","Saintpaulia ionantha","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart","Kleiner Dauerblüher für die Fensterbank. Behaarte Blätter vertragen kein Wasser.",[
 ["umtopfen","03-15","04-30","Jährlich in einen flachen Topf mit Usambaraerde."]],[5,7,14,"Von unten gießen: Wasser in den Untersetzer, nach 20 Minuten den Rest weggießen. Zimmerwarmes Wasser, Blätter nicht benetzen."]),
P("weihnachtsstern","Weihnachtsstern","Euphorbia pulcherrima","Blühende Zimmerpflanzen","B","Sonne",2,"nicht winterhart, ab 15 °C","Rote Hochblätter im Advent. Kälte und Zugluft schon beim Heimtragen schaden.",[
 ["schnitt","04-01","05-15","Nach der Ruhezeit auf 15–20 cm zurückschneiden und umtopfen."],
 ["pflege","09-20","11-15","Für rote Hochblätter zum nächsten Advent: 8 Wochen lang täglich 14 Stunden völlige Dunkelheit (Karton oder Schrank)."]],[5,7,14,"Gießen, sobald die Oberfläche trocken ist, überschüssiges Wasser sofort weggießen."]),
P("bromelie","Bromelie / Guzmanie","Guzmania","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart","Leuchtender Blütenstand, der monatelang hält. Danach stirbt die Mutterpflanze und bildet Kindel.",[
 ["pflege","04-01","06-30","Kindel abtrennen, wenn sie halb so groß sind wie die Mutterpflanze."]],[7,10,30,"Wasser in den Blatttrichter geben und alle zwei Wochen erneuern. Die Erde nur leicht feucht halten."]),
P("alpenveilchen","Alpenveilchen","Cyclamen persicum","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart, mag es kühl","Winterblüher für kühle, helle Räume (12–16 °C). In warmen Wohnzimmern welkt es schnell.",[
 ["pflege","05-15","07-31","Nach der Blüte Sommerruhe: Blätter einziehen lassen, kaum gießen, im August wieder antreiben."]],[3,4,14,"Von unten gießen, nie auf die Knolle. Welke Blüten mit einem Ruck herausdrehen."]),
P("zimmerhibiskus","Zimmerhibiskus / Roseneibisch","Hibiscus rosa-sinensis","Blühende Zimmerpflanzen","B","Sonne",3,"nicht winterhart","Große Blüten, jede hält nur einen Tag. Im Sommer gern auf den Balkon.",[
 ["schnitt","02-15","03-31","Um ein Drittel einkürzen, das fördert Verzweigung und Blüte."],
 ["umtopfen","03-01","04-15","Alle 2 Jahre umtopfen."]],[3,6,7,"Im Sommer viel Wasser, Erde nie austrocknen lassen, sonst wirft er die Knospen ab."]),
P("clivia","Klivie","Clivia miniata","Blühende Zimmerpflanzen","B","Halbschatten",2,"nicht winterhart","Orange Blütendolden im Frühjahr. Blüht nur nach einer kühlen, trockenen Ruhezeit.",[
 ["pflege","10-01","01-31","Ruhezeit: kühl (10–12 °C) und fast trocken halten, nicht düngen. Erst gießen, wenn der Blütenstiel 15 cm hoch ist."],
 ["umtopfen","05-01","06-30","Nur alle 3–4 Jahre nach der Blüte, sie mag enge Töpfe."]],[7,21,14,"Im Sommer mäßig gießen, in der Ruhezeit fast nicht."])
];

const CAT=Object.fromEntries(CATALOG.map(c=>[c.id,c]));

/* ---------- Gießplan ---------- */
const POT_KINDS=["Kübel & Töpfe","Balkon & Terrasse"];
const isIndoor=z=>!!z&&z.kind==="Innenraum";
const LOC={name:"Eschen",lat:47.21,lon:9.52};
const weatherURL=`https://api.open-meteo.com/v1/forecast?latitude=${LOC.lat}&longitude=${LOC.lon}&daily=precipitation_sum,et0_fao_evapotranspiration,temperature_2m_max,temperature_2m_min&past_days=31&forecast_days=7&timezone=Europe%2FZurich`;
const pad=n=>String(n).padStart(2,"0");
const sod=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const dayKey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const daysBetween=(a,b)=>Math.round((sod(b)-sod(a))/86400000);
const mm=n=>`${Math.round(n)} mm`;

function normWx(j){
  const d=j&&j.daily; if(!d||!d.time) return null;
  return {time:d.time,rain:d.precipitation_sum.map(x=>+x||0),et0:d.et0_fao_evapotranspiration.map(x=>+x||0),tmax:d.temperature_2m_max,tmin:d.temperature_2m_min};
}
function indoorInterval(c,winter){
  if(c.iv) return winter?c.iv[1]:c.iv[0];
  const base={1:14,2:7,3:4}[c.w]||7; return winter?Math.round(base*1.5):base;
}
function fertDays(c,m){
  if(!c.iv||!c.iv[2]) return null;
  const from=c.iv[4]||3, to=c.iv[5]||9;
  return m>=from&&m<=to?c.iv[2]:null;
}
/* Gießstatus je Zone.
   Drinnen: Intervall je Pflanze (Sommerhalbjahr/Winter), die durstigste Pflanze bestimmt den Rhythmus.
   Draußen: Wasserbilanz seit dem letzten Gießen = Verdunstung (ET0) minus Regen, Wetter Eschen FL.
   Ab einer Schwelle (je nach Wasserbedarf und ob Topf oder Beet) ist gießen fällig. */
function watering({zones,plantings,log,wx,now}){
  now=now||new Date();
  const today=sod(now), tk=dayKey(today), m=today.getMonth()+1;
  const out=[];
  for(const z of zones){
    const ps=plantings.filter(p=>p.zoneId===z.id&&p.status!=="geplant"&&CAT[p.cat]).map(p=>({p,c:CAT[p.cat]}));
    const zl=log.filter(l=>l.zoneId===z.id).sort((a,b)=>new Date(b.at)-new Date(a.at));
    const last=zl[0]||null, lastFert=zl.find(l=>l.fert)||null;
    const wateredToday=!!last&&dayKey(new Date(last.at))===tk;
    const tips=[]; const seen=new Set();
    for(const x of ps){ if(seen.has(x.c.id)) continue; seen.add(x.c.id); if(x.c.iv&&x.c.iv[3]) tips.push({n:x.c.n,t:x.c.iv[3]}) }
    const r={zone:z,indoor:isIndoor(z),pot:POT_KINDS.includes(z.kind),plants:ps,last,lastFert,wateredToday,state:"ok",dueIn:null,note:"",level:0,fert:false,fertSeason:false,tips,since:last?daysBetween(new Date(last.at),today):null};
    if(!ps.length){r.state="empty";out.push(r);continue}

    if(r.indoor){
      const winter=m>=11||m<=2;
      const iv=Math.min(...ps.map(x=>indoorInterval(x.c,winter)));
      r.interval=iv;
      const done2=new Set();
      for(const x of ps){ if(done2.has(x.c.id)) continue; done2.add(x.c.id);
        const piv=indoorInterval(x.c,winter); const k=Math.round(piv/iv);
        if(k>=2) tips.unshift({n:x.c.n,t:`Braucht seltener Wasser als die anderen hier: nur etwa jedes ${k}. Mal mitgießen.`}) }
      const fds=ps.map(x=>fertDays(x.c,m)).filter(Boolean);
      r.fertSeason=fds.length>0;
      if(r.fertSeason){const fd=Math.min(...fds); r.fert=!lastFert||daysBetween(new Date(lastFert.at),today)>=fd}
      if(!last){r.state="due";r.dueIn=0;r.level=1;r.note="Noch nie abgehakt. Erde prüfen und bei Bedarf gießen."}
      else{
        r.dueIn=iv-r.since; r.level=Math.min(1,r.since/iv);
        r.state=wateredToday?"done":r.dueIn<=0?"due":r.dueIn===1?"soon":"ok";
        r.note=`Rhythmus ${winter?"im Winter":"in der Wachstumszeit"}: etwa alle ${iv} Tage. Vorher Fingerprobe: Ist die Erde noch feucht, einen Tag warten.`;
      }
      out.push(r);continue;
    }

    const wmax=Math.max(...ps.map(x=>x.c.w||2));
    const thr=r.pot?({1:8,2:5,3:3}[wmax]):({1:28,2:18,3:12}[wmax]);
    r.threshold=thr;
    if(!r.pot&&(m>=11||m<=3)){
      r.state=wateredToday?"done":"winter";
      r.note="Winterruhe: Beete, Rasen und Gehölze brauchen jetzt kein Wasser. Ausnahme: Immergrüne an frostfreien Tagen nach langer Trockenheit.";
      out.push(r);continue;
    }
    const ti=wx&&wx.time?wx.time.indexOf(tk):-1;
    if(ti<0){
      let iv=r.pot?({1:5,2:3,3:2}[wmax]):({1:10,2:6,3:4}[wmax]); if(m>=11||m<=3) iv*=4;
      r.interval=iv;
      if(!last){r.state="due";r.dueIn=0;r.level=1}
      else{r.dueIn=iv-r.since;r.level=Math.min(1,r.since/iv);r.state=wateredToday?"done":r.dueIn<=0?"due":r.dueIn===1?"soon":"ok"}
      r.note="Ohne Wetterdaten geschätzt. Bei Regen entsprechend später gießen.";
      out.push(r);continue;
    }
    const T=wx.time, startKey=last?dayKey(new Date(last.at)):null;
    let def=0, rain=0, et=0;
    for(let i=0;i<=ti;i++){
      if(startKey&&T[i]<=startKey) continue;
      rain+=wx.rain[i]; et+=wx.et0[i]; def=Math.max(0,def+wx.et0[i]-wx.rain[i]);
    }
    r.deficit=def; r.level=Math.min(1,def/thr); r.rainSince=rain; r.etSince=et;
    const since=last?`Seit dem letzten Gießen ${mm(rain)} Regen und ${mm(et)} Verdunstung.`:"Noch nie abgehakt, gerechnet ab dem Wetter der letzten 4 Wochen.";
    if(wateredToday){r.state="done";r.note=since}
    else if(def>=thr){
      r.dueIn=0;
      const tmax=+wx.tmax[ti], rt=wx.rain[ti+1]||0;
      if(tmax<=2){r.state="wait";r.note="Frost: heute nicht gießen, gefrorene Erde nimmt kein Wasser auf."}
      else if(rt>=(r.pot?8:5)){r.state="wait";r.note=`Kann warten: für morgen sind etwa ${mm(rt)} Regen angesagt.`}
      else {r.state="due";r.note=since}
    } else {
      let d=def;
      for(let j=ti+1;j<T.length;j++){ d=Math.max(0,d+wx.et0[j]-wx.rain[j]); if(d>=thr){r.dueIn=j-ti;break} }
      r.state=r.dueIn===1?"soon":"ok";
      r.note=since;
    }
    out.push(r);
  }
  const order={due:0,wait:1,soon:2,done:3,ok:4,winter:5,empty:6};
  return out.sort((a,b)=>order[a.state]-order[b.state]||((a.dueIn??99)-(b.dueIn??99))||((a.zone.order||0)-(b.zone.order||0)));
}

/* Zeilen aus der Datenbank (für den täglichen Benachrichtigungs-Job) */
const fromRow={
  zone:r=>({id:r.id,name:r.name,kind:r.kind,light:r.light,color:r.color,note:r.note,order:r.ord}),
  planting:r=>({id:r.id,zoneId:r.zone_id,cat:r.cat,count:r.count,status:r.status,note:r.note}),
  log:r=>({id:r.id,zoneId:r.zone_id,at:r.at,by:r.by_name,fert:r.fert})};

G.GM={P,CATALOG,CAT,isIndoor,POT_KINDS,LOC,weatherURL,normWx,watering,fromRow,dayKey};
})(typeof window!=="undefined"?window:globalThis);
