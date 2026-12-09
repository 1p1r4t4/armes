// Temas del programa oficial (Resolución DGGC 19-10-1998, Anexo I, y programa publicado por la Guardia Civil).
// "examen" = preguntas por tema según el programa oficial (suma 24; el examen real tiene 20).
// "sim" = reparto usado en el simulacro de 20 preguntas (proporcional al oficial).
window.TEMAS = [
 {n:1, titulo:"Funcionamiento de las armas", corto:"Funcionamiento y seguridad", examen:4, sim:3,
  pdf:"tema1", img:["img/escopeta.svg","img/rifle.svg","img/cartucho.svg"],
  claves:[
   "<b>Automática</b>: dispara en ráfaga con una sola presión del disparador. <b>Semiautomática</b>: se recarga sola pero exige apretar el disparador en cada tiro. <b>De repetición</b>: la recarga la hace el tirador con un mecanismo. <b>De un solo tiro</b>: sin cargador, se carga a mano cada vez.",
   "Escopeta: ánimas <b>lisas o estriadas</b>. Rifle: ánima <b>estriada</b>, percusión <b>central</b> en caza mayor. La recámara tiene la forma del <b>cartucho</b>.",
   "<b>Choke</b>: estrangulamiento de la boca de fuego de la escopeta. Los rifles semiautomáticos no tienen choke.",
   "<b>Cargar</b> es montar el arma para disparar; <b>alimentar</b> es meter cartuchos en el depósito. <b>Montada</b>: mecanismo de disparo y percusión en disposición de funcionar.",
   "La <b>biela</b> transmite el movimiento del disparador. El muelle del cargador eleva el cartucho frente a la recámara. En un rifle, el <b>extractor</b> saca la vaina. Disparar en vacío puede romper la aguja percutora.",
   "Puntería: el <b>alza</b> regula la altura del impacto; el <b>punto de mira</b>, el desplazamiento lateral.",
   "<b>Piezas fundamentales</b>: escopeta, <b>báscula y cañón</b>; rifle, <b>cerrojo y cañón</b>. La culata y los elementos de puntería no lo son.",
   "Seguro manual: evita el disparo aun con el arma montada; en posición «S» no dispara. Una escopeta semiautomática <b>sí</b> puede tener seguro automático.",
   "Seguridad: actúa <b>siempre como si el arma estuviera cargada</b>; al cogerla, comprueba que está descargada; dedo fuera del disparador; descárgala ante otras personas; al cerrar la escopeta, boca de fuego <b>hacia el suelo</b>; con rifle, asegúrate de ver la zona de impacto.",
   "Transporte y custodia: armas <b>descargadas y sin alimentar</b>; nunca dejarlas en el maletero en la vía pública; las de 2ª.2 se guardan en el propio domicilio en <b>armero homologado</b>.",
   "Limpieza: <b>baqueta</b> para el cañón; madera con <b>aceite de linaza</b>; si se moja, limpiarla y engrasarla cuanto antes; límpiala en una habitación donde estés solo."
  ]},
 {n:2, titulo:"Categorías de las armas según el Reglamento", corto:"Categorías y prohibidas", examen:3, sim:3,
  pdf:"tema2", img:["img/categorias.svg"],
  claves:[
   "La categoría depende del grado de peligrosidad <b>y</b> de sus características, destino o utilización (a veces, de la licencia). Hay <b>nueve categorías</b>.",
   "<b>Arma corta</b>: cañón de hasta 30 cm o longitud total de hasta 60 cm. <b>Arma larga</b>: cualquier otra.",
   "<b>1ª</b>: armas de fuego cortas (pistolas, revólveres, incluso de un solo tiro del 22). <b>2ª.1</b>: largas de vigilancia y guardería. <b>2ª.2</b>: largas rayadas para caza mayor y cañones estriados adaptables a escopetas.",
   "<b>3ª.1</b>: largas rayadas de 5,6 mm (.22 anular) para tiro deportivo. <b>3ª.2</b>: escopetas y largas de ánima lisa. <b>3ª.3</b>: aire o gas comprimido de más de 24,2 julios (asimiladas a escopetas).",
   "<b>4ª.1</b>: carabinas y pistolas de aire comprimido de repetición o semiautomáticas y revólveres de doble acción (hasta 24,2 J). <b>4ª.2</b>: de un solo tiro y revólveres de acción simple.",
   "<b>5ª</b>: armas blancas. <b>6ª</b>: armas antiguas e históricas. <b>7ª.2</b>: ballestas; <b>7ª.3</b>: lanzacabos; <b>7ª.6</b>: armas de alarma. <b>9ª</b>: armas inutilizadas.",
   "Ballestas y arcos (7ª) se asimilan a escopetas: se documentan con licencia <b>E</b>, nunca con la D.",
   "<b>Prohibidas</b>: silenciadores (ninguno, ni con licencia D), armas largas de cañones recortados, armas camufladas bajo otro objeto, armas de fuego combinadas con blancas, armas modificadas sustancialmente sin autorización, puñales, navajas automáticas, rompecabezas, munición perforante, explosiva, incendiaria o dum-dum.",
   "Prohibidas a particulares: rifle semiautomático cuyo cargador supera <b>11</b> cartuchos y pistola que supera <b>21</b>; armas automáticas transformadas en semiautomáticas.",
   "Las armas automáticas son siempre <b>armas de guerra</b>, igual que una escopeta de calibre 20 mm. Las armas de guerra no se pueden legalizar a particulares. Los calibres .308 Win y 7,62x39 sirven para caza mayor con bala expansiva y rifle de repetición.",
   "Las miras telescópicas están permitidas en 2ª.2 y en 3ª.2."
  ]},
 {n:3, titulo:"Circulación, revista y transferencia de armas", corto:"Circulación y revista", examen:3, sim:3,
  pdf:"tema3", img:[],
  claves:[
   "<b>Guía de circulación</b>: ampara el traslado de un arma sin licencia ni guía de pertenencia. La expide la Intervención de Armas; un componente esencial (por ejemplo, la báscula) también la necesita.",
   "Compra en otra localidad: la guía la expide la Intervención del lugar de compra y el particular tiene <b>10 días</b> para presentarse. Un arma larga rayada nueva se envía por <b>empresa de transporte</b>.",
   "Envíos: nunca cargadas, nunca por correo, nunca con su munición en el mismo paquete, y nunca un rifle junto a una escopeta. El contenido se declara en la documentación y en el paquete.",
   "<b>Revista</b>: armas de 2ª y 3ª categoría (escopetas, rifles, ballestas, concurso) cada <b>5 años</b>, en el mes de renovación de la licencia y presentando el arma. Las de 4ª no pasan revista.",
   "Un tercero con licencia puede pasar la revista con autorización escrita del titular. No pasar revista es infracción leve; no pasar dos consecutivas supone depositar el arma y anular la guía.",
   "<b>Venta</b>: siempre con conocimiento de la Intervención de Armas, a quien tenga licencia para esa arma; se entrega la guía y se expide una nueva al comprador.",
   "<b>Préstamo</b> de armas de caza: máximo <b>15 días</b>, por escrito, fechado y firmado, con la guía de pertenencia y solo a quien tenga licencia de armas y licencia de caza."
  ]},
 {n:4, titulo:"Documentación para la tenencia y uso de armas", corto:"Licencias y documentos", examen:4, sim:3,
  pdf:"tema4", img:["img/licencias.svg"],
  claves:[
   "Edad mínima para una licencia de armas: <b>18 años</b>. Solo se puede tener <b>una</b> licencia D.",
   "<b>Licencia D</b>: armas largas rayadas para caza mayor y cañones estriados adaptables. Para usar el rifle se lleva la licencia D y la guía del arma. Las miras telescópicas de caza mayor, para titulares de D.",
   "<b>Licencia E</b>: categorías 3ª, 7ª.2 y 7ª.3. Hasta <b>6 escopetas</b> y 6 rifles de tiro deportivo. Se acredita la afición a la caza con la licencia de caza.",
   "Vigencia D y E: <b>5 años</b>. Desde los <b>67</b> años se visan cada 3 años. Plazo de resolución: 3 meses. Revocación: máximo 2 años.",
   "<b>Autorización temporal de uso</b>: la da el Interventor por licencia próxima a caducar o por pérdida o robo; dura <b>3 meses</b>.",
   "<b>Guía de pertenencia</b>: una por arma, la expide el Interventor y acompaña al arma en uso, depósito y transporte. Exentos: arcos y pistolas lanzabengalas.",
   "<b>Menores</b> (autorización especial, válida hasta la mayoría de edad): escopetas desde 14 años; rifle de caza mayor desde 16; siempre acompañados por un mayor con licencia D, E o F. Un menor no puede ser titular de una escopeta.",
   "<b>Tarjeta Europea</b>: para viajar por la UE; dura 5 años; para españoles y extranjeros residentes en España.",
   "Un rifle automático no puede ampararse en licencia D: es arma de guerra prohibida a particulares."
  ]},
 {n:5, titulo:"Régimen sancionador", corto:"Sanciones", examen:3, sim:2,
  pdf:"tema5", img:[],
  claves:[
   "<b>Atención</b>: las cifras de este tema siguen la ley antigua que recoge el banco oficial. Para el examen, estudia las del banco.",
   "Los hechos pueden ser infracciones penales o administrativas (muy graves, graves y leves). No se imponen sanción penal y administrativa por el mismo hecho.",
   "Prescripción de infracciones: leves <b>3 meses</b>, graves <b>1 año</b>, muy graves <b>2 años</b>. Sanciones: leves 1 año, graves 2, muy graves 4.",
   "Multas (banco): leve hasta 300,51 €; grave de 300,51 a 30.050,61 €; muy grave de 30.050,61 a 601.012,10 €.",
   "<b>Muy grave</b>: almacenar sin autorización armas de fuego, o medidas de seguridad insuficientes en fábricas y depósitos.",
   "<b>Grave</b>: tener, adquirir, ceder o vender armas de 2ª.2 y 3ª.2 sin documentación; licencia caducada aunque sea 20 días; datos falsos; portar armas en establecimientos públicos y lugares de reunión; negarse a mostrar el arma a la policía.",
   "<b>Leve</b>: lo mismo con ballestas; no denunciar pérdida o sustracción; no pasar revista.",
   "<b>Retirada</b>: desposesión de las armas y prohibición de adquirirlas. Recortar los cañones de una escopeta está prohibido siempre."
  ]},
 {n:6, titulo:"Reparación, prueba y depósito de armas", corto:"Reparación, prueba y depósito", examen:3, sim:3,
  pdf:"tema6", img:[],
  claves:[
   "Solo reparan armas los <b>armeros</b> con establecimiento inscrito y las fábricas. El titular puede llevarla con su guía y licencia; la guía queda en la armería durante la reparación.",
   "Los cambios de calibre o de estructura requieren conocimiento de la Intervención de Armas (y del Ministerio de Defensa si son de guerra).",
   "<b>Prueba de armas</b>: un comerciante o fabricante solo la deja a quien tenga licencia, con un documento personal e intransferible visado por la Intervención, válido <b>5 días</b>. Se prueba en campos de federaciones, terrenos cinegéticos controlados o galerías; nunca en la vía pública.",
   "<b>Depósito</b>: inmediato si caduca la licencia o se anula la guía; si se pierde la licencia, se depositan armas y guías.",
   "Fallecimiento: los herederos depositan las armas (en los 6 meses siguientes) y disponen de <b>1 año</b> para recuperarlas o venderlas. Pasado el plazo, las armas se destruyen; las de valor histórico se subastan."
  ]},
 {n:7, titulo:"Armas de colección, definiciones, calibres, munición y pólvora", corto:"Colección y munición", examen:4, sim:3,
  pdf:"tema7", img:["img/cartucho.svg"],
  claves:[
   "<b>El tema que más rinde</b>: solo 22 preguntas en el banco y unas 4 en el examen. Apréndelo entero primero.",
   "<b>Arma antigua</b>: modelo o fabricación anterior al <b>1-1-1890</b>. Cuidado con la pregunta trampa que dice 1899: es falsa.",
   "<b>Reproducción</b>: copia que reúne todas las características y aptitudes del original. <b>Réplica</b>: objeto que por su apariencia puede inducir a confusión.",
   "Las armas de 6ª.2 y de avancarga necesitan certificado del Banco Oficial de Pruebas y <b>autorización especial</b>; se usan excepcionalmente en campos o galerías controlados.",
   "Reproducciones: munición de pólvora negra; 100 cartuchos al año por arma corta; nunca más de 200 en depósito; las cortas se guardan en caja fuerte clase III. Sin uso, basta con el libro-registro de coleccionista.",
   "Un arma está <b>inutilizada</b> cuando lo están <b>todos</b> sus componentes esenciales. La munición es el cartucho incluida la vaina. La bala explosiva es de uso militar.",
   "Transformar un arma de guerra en civil es <b>desmilitarizar</b>. Un arma de un solo tiro nunca puede llevar cargador.",
   "Historia: el primer ejército con revólveres fue el <b>norteamericano</b>; el primer arma de repetición reglamentaria en España, el revólver <b>Lefaucheux</b>. El cartucho de percusión central se usa desde 1868."
  ]}
];
