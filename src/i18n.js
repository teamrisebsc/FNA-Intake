/* Spanish mode. A see-through layer over the screen.
   It swaps the words you see (text, placeholders, tooltips) and never touches what is typed in a box,
   the saved client, the PDF or the MyWFG Sheet. In English it does nothing at all.
   To add a phrase: put the exact English (as it shows on screen) and the Spanish in D below. */
(function (root) {
  let lang = 'en';
  const LOC = () => (lang === 'es' ? 'es-US' : 'en-US');

  /* ---------- exact phrases ---------- */
  const D = {
    // top bar, menus, buttons
    'Team RISE': 'Team RISE', 'Intake': 'Intake', 'New client': 'Cliente nuevo', 'Save': 'Guardar', 'Find a box': 'Buscar casilla',
    'The math': 'Los números', 'Clients': 'Clientes', 'New': 'Nuevo', 'Open PDF': 'Abrir PDF', 'Preview PDF': 'Ver PDF', 'MyWFG Sheet': 'Hoja MyWFG',
    'Build report': 'Crear reporte', 'More': 'Más', 'Download PDF': 'Descargar PDF', 'Open a filled PDF': 'Abrir un PDF lleno', 'Find any box': 'Buscar casilla',
    'Find any box (Ctrl or Cmd + K)': 'Buscar casilla (Ctrl o Cmd + K)', 'Load answers from a filled FNA Intake PDF': 'Cargar respuestas de un PDF de FNA Intake lleno',
    'Typing guide: every MyWFG FNA box, in MyWFG\'s order': 'Guía para escribir: cada casilla del FNA de MyWFG, en el orden de MyWFG',
    'Open this client in the FNA Report app': 'Abrir este cliente en la app FNA Report',
    'Save now (Ctrl or Cmd + S). Every change also saves as you type.': 'Guardar ahora (Ctrl o Cmd + S). Cada cambio también se guarda mientras escribes.',
    'Saved on this device': 'Guardado en este aparato', 'Saved in this browser on this device only.': 'Guardado solo en este navegador, en este aparato.',
    'Saved only on this device. Nothing leaves this computer unless you download the PDF.': 'Guardado solo en este aparato. Nada sale de esta computadora a menos que descargues el PDF.',
    'Nothing yet': 'Nada todavía', 'Close': 'Cerrar', 'Close (Esc)': 'Cerrar (Esc)', 'Delete': 'Borrar', 'Undo': 'Deshacer', 'Back': 'Atrás', 'Show me': 'Muéstrame',
    'No saved clients yet.': 'Todavía no hay clientes guardados.', 'Unnamed client': 'Cliente sin nombre', 'No match': 'Nada coincide',
    'Find a box... try "spouse 401k" or "mortgage"': 'Buscar casilla... prueba "spouse 401k" o "hipoteca"',
    'Quick capture': 'Captura rápida', 'Type in additional details here': 'Escribe más detalles aquí', 'Drop it in (Enter)': 'Ponerlo (Enter)',
    'Who is talking (Option + S)': 'Quién está hablando (Option + S)', 'type what you hear': 'escribe lo que oyes', 'switch who is talking': 'cambia quién habla',
    'several facts at once': 'varios datos a la vez', 'find any box': 'busca cualquier casilla', '● talking': '● hablando', 'talking': 'hablando',
    'Notes': 'Notas', 'Notes (Option + N)': 'Notas (Option + N)', 'Go to Notes': 'Ir a Notas', 'Same notes as section 10': 'Las mismas notas de la sección 10',
    'Type anything you hear. It shows up in Notes at the end of the intake and prints on the PDF.': 'Escribe lo que oigas. Aparece en Notas al final de la entrevista y se imprime en el PDF.',
    'Captured': 'Capturado', 'latest first': 'lo más nuevo primero', 'Filled in': 'Llenado', 'Picked up where you left off': 'Seguimos donde te quedaste',
    'Keep going': 'Seguir', 'Start a new one': 'Empezar uno nuevo', 'Building it': 'Preparándolo', 'OK': 'OK',
    'The MyWFG Sheet downloads in a few seconds.': 'La Hoja MyWFG se descarga en unos segundos.', 'The PDF opens in a few seconds.': 'El PDF se abre en unos segundos.',
    'Type what you hear in the bar below. It lands in the right box.': 'Escribe lo que oyes en la barra de abajo. Cae en la casilla correcta.',
    'Pick from a calendar': 'Elegir en un calendario', 'Pick a date from a calendar': 'Elegir una fecha en un calendario', 'Tap to pick a date': 'Toca para elegir una fecha',
    'Pick one': 'Elige uno', 'auto': 'auto', 'Details': 'Detalles', 'Yes': 'Sí', 'No': 'No', 'Both': 'Ambos', 'both': 'ambos', 'Other': 'Otro', 'Less': 'Menos',
    'Write it the way they say it. The box grows as you type.': 'Escríbelo como lo dicen. La casilla crece mientras escribes.',
    'Read this out loud, then ask.': 'Lee esto en voz alta y luego pregunta.', 'Close with this question': 'Cierra con esta pregunta',
    'Anything you capture that has no box lands here too.': 'Todo lo que captures que no tenga casilla también cae aquí.',

    // section names and nav
    'Household': 'Hogar', 'Opening': 'Apertura', 'Goals': 'Metas', 'Goals and dreams': 'Metas y sueños', 'Retirement': 'Jubilación',
    'Estate and debt': 'Herencia y deudas', 'Income': 'Ingresos', 'Protection': 'Protección', 'Expenses and savings': 'Gastos y ahorros', 'Expenses': 'Gastos',
    'Next meeting': 'Próxima reunión', 'Notes and recommendations': 'Notas y recomendaciones', 'People': 'Personas', 'Debt': 'Deudas',

    // 01 household
    'Agent(s)': 'Agente(s)', 'Your name and your trainer': 'Tu nombre y el de tu entrenador', 'Date': 'Fecha', 'Email': 'Correo', 'name@email.com': 'nombre@correo.com',
    'Prospect': 'Prospecto', 'Spouse': 'Cónyuge', 'Spouse / partner': 'Cónyuge / pareja', 'Spouse / partner at the table': 'Cónyuge / pareja en la mesa',
    'Name': 'Nombre', 'First and last': 'Nombre y apellido', 'Age': 'Edad', 'Date of birth': 'Fecha de nacimiento', 'M / F': 'Sexo (M / F)', 'MM/DD/YYYY': 'MM/DD/AAAA',
    '+ Add a dependent': '+ Agregar un dependiente', 'Not a dependent': 'No es dependiente', 'No college money': 'Sin fondo para universidad',
    'Separated, grown, or lives somewhere else, but still in the plan': 'Separado, adulto o vive en otro lugar, pero sigue en el plan',
    'Leave this child out of the Education number': 'Dejar a este hijo fuera del número de Educación', 'Remove this dependent': 'Quitar este dependiente',
    'Prospect name': 'Nombre del prospecto', 'Prospect age': 'Edad del prospecto', 'Prospect date of birth': 'Fecha de nacimiento del prospecto', 'Prospect M/F': 'Sexo del prospecto',
    'Spouse name': 'Nombre del cónyuge', 'Spouse age': 'Edad del cónyuge', 'Spouse date of birth': 'Fecha de nacimiento del cónyuge', 'Spouse M/F': 'Sexo del cónyuge',

    // 02 opening
    'Out of everything we talked about today, what stood out to you the most?': 'De todo lo que hablamos hoy, ¿qué fue lo que más le llamó la atención?',
    'Why is that?': '¿Por qué?', 'What stood out the most': 'Lo que más le llamó la atención', 'Why is that (stood out)': 'Por qué (lo que más le llamó la atención)',

    // 03 goals
    'Now let us get into your specific financial goals and dreams. What are some of the financial goals you are most focused on in the next 1 to 3 years?': 'Ahora hablemos de sus metas y sueños financieros. ¿En qué metas financieras está más enfocado en los próximos 1 a 3 años?',
    'Pay off debt': 'Pagar deudas', 'Buy property': 'Comprar propiedad', 'Leaving a legacy': 'Dejar un legado', 'Support family': 'Apoyar a la familia', 'Savings': 'Ahorros',
    'Any additional goals in the next 3 to 7 years?': '¿Alguna otra meta en los próximos 3 a 7 años?', 'How about 7+ years?': '¿Y a más de 7 años?',
    'Out of all of these goals, what is most important to you?': 'De todas estas metas, ¿cuál es la más importante para usted?', 'And why?': '¿Y por qué?',
    'Other goals': 'Otras metas', 'Other goals in their words': 'Otras metas en sus palabras', 'Longer range': 'A más largo plazo', 'goals': 'metas',

    // 04 retirement
    'At what age would you like to be in a financial position to not have to work a job anymore?': '¿A qué edad le gustaría estar en una posición financiera para ya no tener que trabajar?',
    'How much would you want coming in per month in retirement?': '¿Cuánto le gustaría recibir al mes en su jubilación?',
    'Done working at age': 'Deja de trabajar a los', 'Wants per month in retirement': 'Quiere al mes en la jubilación',
    'Let’s look at what you have saved so far... Do you have any current employer retirement accounts?': 'Veamos lo que ha ahorrado hasta ahora... ¿Tiene cuentas de jubilación con su empleador actual?',
    'Employer': 'Empleador', 'Former employer': 'Empleador anterior', 'Balance': 'Saldo', 'Contrib %': 'Aporte %', 'Match %': 'Aporte del empleador %', 'Employer match %': 'Aporte del empleador %',
    'They put in %': 'Ellos aportan %', 'or they put in $': 'o aportan $', 'or employer match $': 'o el empleador aporta $', 'or $': 'o $',
    'Other account (IRA, TSP...)': 'Otra cuenta (IRA, TSP...)', 'Other account type': 'Tipo de otra cuenta', 'Any old retirement accounts?': '¿Alguna cuenta de jubilación anterior?',
    '+ Add more accounts': '+ Agregar más cuentas', '+ Add another account': '+ Agregar otra cuenta', 'Remove this account': 'Quitar esta cuenta',
    'Accounts past the 2 lines on the paper print in Notes.': 'Las cuentas que pasan de las 2 líneas del papel se imprimen en Notas.',
    'Do you have a pension?': '¿Tiene una pensión?', 'Pension: employer / admin': 'Pensión: empleador / administrador', 'Pension years of service': 'Años de servicio para la pensión',
    'Monthly pension': 'Pensión mensual', 'Years': 'Años', 'Any tax free retirement accounts?': '¿Alguna cuenta de jubilación libre de impuestos?', 'Type and balance': 'Tipo y saldo',
    'What are your thoughts about your retirement accounts?': '¿Qué piensa de sus cuentas de jubilación?', 'Thoughts on retirement accounts': 'Opinión sobre las cuentas de jubilación',
    '(Find out if they’re dissatisfied, and if so, why)': '(Averigua si no están satisfechos y, si es así, por qué)',
    'Any other accounts we haven’t discussed?': '¿Alguna otra cuenta que no hayamos hablado?', 'How about regular bank or credit union accounts?': '¿Y cuentas normales de banco o cooperativa de crédito?',
    'Checking': 'Cuenta de cheques', 'Would you like us to show you a way to protect your retirement savings from market loss?': '¿Le gustaría que le mostremos una forma de proteger sus ahorros de jubilación de las pérdidas del mercado?',
    'Are you interested in creating a lifetime income stream that you can never outlive?': '¿Le interesa crear un ingreso de por vida que nunca se le acabe?',
    'Saved for retirement': 'Ahorrado para la jubilación', 'Account': 'Cuenta',

    // 05 estate and debt
    'Do you have a Will?': '¿Tiene un testamento?', 'How about a Living Trust?': '¿Y un fideicomiso en vida?', 'Is that important to you?': '¿Es importante para usted?',
    '(having a Will or Trust in place)': '(tener un testamento o fideicomiso)', 'Flag: introduce them to an estate attorney. This prints in Notes.': 'Aviso: preséntales a un abogado de herencias. Esto se imprime en Notas.',
    'Any debts you’re working towards paying off?': '¿Tiene deudas que está tratando de pagar?', '(Mortgage, car loan, student loan, credit cards, personal loans, etc.)': '(Hipoteca, préstamo de auto, préstamo estudiantil, tarjetas de crédito, préstamos personales, etc.)',
    'Type of debt': 'Tipo de deuda', 'Interest rate': 'Tasa de interés', 'Monthly payment': 'Pago mensual', 'Per month': 'Al mes', 'per month': 'al mes', '/mo': '/mes',
    'Mortgage': 'Hipoteca', 'Car loan': 'Préstamo de auto', 'Student loan': 'Préstamo estudiantil', 'Credit card': 'Tarjeta de crédito', 'Personal loan': 'Préstamo personal',
    'Mortgage balance': 'Saldo de la hipoteca', 'Mortgage interest rate': 'Tasa de interés de la hipoteca', 'Mortgage monthly payment': 'Pago mensual de la hipoteca',
    '+ Add another debt': '+ Agregar otra deuda', 'Remove this debt': 'Quitar esta deuda', 'Debts past the 6 lines on the paper print in Notes.': 'Las deudas que pasan de las 6 líneas del papel se imprimen en Notas.',
    'Total debt': 'Deuda total', 'Debts besides the mortgage': 'Deudas aparte de la hipoteca', 'Monthly payments': 'Pagos mensuales', 'Total owed': 'Total que debe',
    'Lots of debt?': '¿Muchas deudas?', 'PowerPay (Utah State University, free) builds a step by step payoff plan.': 'PowerPay (Universidad Estatal de Utah, gratis) arma un plan paso a paso para pagar las deudas.',

    // 06 income
    'How often do you get paid? After they take out taxes and retirement contributions, what do you take home each paycheck?': '¿Cada cuánto le pagan? Después de impuestos y aportes a la jubilación, ¿cuánto recibe en cada cheque?',
    'Every 2 weeks': 'Cada 2 semanas', 'Twice a month': 'Dos veces al mes', 'Weekly': 'Semanal', 'Monthly': 'Mensual', 'Once a month': 'Una vez al mes', 'twice a month': 'dos veces al mes',
    'Every 2 weeks take home': 'Neto cada 2 semanas', 'Twice a month take home': 'Neto dos veces al mes', 'Weekly take home': 'Neto semanal', 'Once a month take home': 'Neto una vez al mes',
    'Do you have any other sources of income other than your job?': '¿Tiene otras fuentes de ingreso además de su trabajo?', 'Source': 'Fuente', 'Rental, business, bonus': 'Renta, negocio, bono',
    'Do you currently have any passive income streams?': '¿Tiene actualmente alguna fuente de ingreso pasivo?', 'Total net income per month': 'Ingreso neto total al mes', 'Total net income': 'Ingreso neto total',
    'Take home': 'Ingreso neto', 'Other income 1 source': 'Otro ingreso 1: fuente', 'Other income 1 per month': 'Otro ingreso 1: al mes', 'Other income 2 source': 'Otro ingreso 2: fuente', 'Other income 2 per month': 'Otro ingreso 2: al mes',

    // 07 protection
    'Do you have Life Insurance protection through your job?': '¿Tiene protección de seguro de vida por su trabajo?', 'Coverage amount': 'Monto de cobertura',
    'How about any protection outside of what your job offers?': '¿Y alguna protección fuera de lo que ofrece su trabajo?', 'Coverage outside the job': 'Cobertura fuera del trabajo',
    'Do you know what type it is?': '¿Sabe qué tipo es?', '(term, universal, IUL, whole)': '(temporal, universal, IUL, vida entera)', 'Term': 'Temporal', 'Universal': 'Universal', 'Whole': 'Vida entera', 'IUL': 'IUL', 'Perm': 'Permanente',
    'If term, # of years?': 'Si es temporal, ¿cuántos años?', 'Term years': 'Años del temporal', 'What company?': '¿Qué compañía?', 'Company': 'Compañía',
    'How much do you pay each month for it?': '¿Cuánto paga al mes por ella?', 'How long have you had it for?': '¿Cuánto tiempo hace que la tiene?', 'Had it how long': 'Hace cuánto la tiene',
    'Monthly cost of plan': 'Costo mensual del plan', 'Premium per month': 'Costo por mes', 'Life coverage through job': 'Cobertura de vida por el trabajo',
    'What are your thoughts on the plan you have?': '¿Qué piensa del plan que tiene?', 'Thoughts on current plan': 'Opinión sobre el plan actual', '(Dissatisfied? Who helped them get it?)': '(¿No está satisfecho? ¿Quién le ayudó a conseguirlo?)',
    '+ Add another plan': '+ Agregar otro plan', 'Remove this plan': 'Quitar este plan', 'Extra plans add to what they already have and print in Notes.': 'Los planes extra se suman a lo que ya tienen y se imprimen en Notas.',
    'The industry recommends using the DIME method to determine how much protection is needed, so if we add up...': 'La industria recomienda usar el método DIME para calcular cuánta protección se necesita, así que si sumamos...',
    'DIME': 'DIME', 'DIME: how much protection is needed': 'DIME: cuánta protección se necesita', 'DIME education': 'Educación (DIME)',
    'ebts': 'eudas (Debts)', 'ortgage': 'ipoteca (Mortgage)', 'ducation': 'ducación', 'ncome · 10x': 'ngresos · 10x',
    'would be the min amount necessary to protect your loved ones. What are your thoughts on how much you would want to have?': 'sería el mínimo necesario para proteger a sus seres queridos. ¿Cuánto le gustaría tener?',
    'Minimum to protect their loved ones': 'Mínimo para proteger a sus seres queridos', 'How much would they want to have?': '¿Cuánto les gustaría tener?',
    'Has': 'Tiene', 'Gap': 'Faltante', 'Education per kid': 'Educación por hijo',
    'How familiar are you with the two main types of protection, term vs perm?': '¿Qué tanto conoce los dos tipos principales de protección, temporal o permanente?', 'Familiar': 'Lo conoce', 'Not familiar': 'No lo conoce',
    'Term vs perm script': 'Guion temporal o permanente', 'Term vs perm script (recap for the spouse)': 'Guion temporal o permanente (resumen para el cónyuge)',
    'Term is temporary, lasts for a max of 30 years, it is like renting an apartment. Because 99% of term plans never pay out any benefits, it is very cheap. Perm stands for a category of permanent options: whole life, universal life, IULs, VULs. Depending on the type of permanent plan, some offer additional benefits like tax free retirement income, long term care protection, college funding, and other living benefits. But because there are so many more benefits, it is not as dirt cheap as term. Permanent plans are like owning your house, where you will eventually get back much more than what you put in.': 'El temporal es por un tiempo, dura máximo 30 años, es como rentar un departamento. Como el 99% de los planes temporales nunca pagan ningún beneficio, es muy barato. Permanente es una categoría de opciones: vida entera, vida universal, IUL, VUL. Según el tipo de plan permanente, algunos ofrecen beneficios adicionales como ingreso de jubilación libre de impuestos, protección para cuidado a largo plazo, fondos para la universidad y otros beneficios en vida. Pero como tiene muchos más beneficios, no es tan barato como el temporal. Los planes permanentes son como ser dueño de su casa, donde al final recibe mucho más de lo que puso.',
    'We offer both. As a concept, which do you prefer? ... Why is that?': 'Ofrecemos los dos. Como concepto, ¿cuál prefiere? ... ¿Por qué?', 'Do you prefer term or perm? ... Why is that?': '¿Prefiere temporal o permanente? ... ¿Por qué?',
    'Prefers': 'Prefiere', 'Why term or perm': 'Por qué temporal o permanente', 'Health': 'Salud',
    'If you had to rate yourself on a scale of 1 to 10, 10 being very healthy, what number would you give yourself (and why)?': 'Si tuviera que calificarse del 1 al 10, siendo 10 muy saludable, ¿qué número se daría (y por qué)?',
    'Health rating why': 'Por qué esa calificación de salud', 'Do you take any prescription medication or have any diagnoses?': '¿Toma algún medicamento recetado o tiene algún diagnóstico?',
    '(If yes, get med list and year diagnosed)': '(Si dice que sí, anota los medicamentos y el año del diagnóstico)', 'Medications and diagnoses': 'Medicamentos y diagnósticos',
    'Do you smoke?': '¿Fuma?', 'Smoking details': 'Detalles de fumar', 'What they smoke, how often, when they started or quit': 'Qué fuma, cada cuánto, cuándo empezó o dejó',
    'Last time they used any nicotine (cigarettes, vapes, pouches, gum)': 'Última vez que usó nicotina (cigarros, vapeadores, bolsitas, chicle)', 'Still uses': 'Todavía usa',
    'Any DUIs in the past 5 years?': '¿Alguna multa por manejar bajo la influencia (DUI) en los últimos 5 años?', 'DUI details': 'Detalles del DUI', 'How many, what year, anything still open': 'Cuántas, qué año, si alguna sigue abierta',
    'Did a parent or sibling pass away from heart disease or cancer before age 60?': '¿Alguno de sus padres o hermanos murió de enfermedad del corazón o cáncer antes de los 60?',
    'Ft': 'Pies', 'In': 'Pulg.', 'Weight': 'Peso', 'Weight (lbs)': 'Peso (lb)', 'Height feet': 'Estatura (pies)', 'Height inches': 'Estatura (pulgadas)',
    'Do you have Long-Term Care protection?': '¿Tiene protección para cuidado a largo plazo?', 'LTC coverage': 'Cobertura de cuidado a largo plazo', 'LTC monthly cost': 'Costo mensual del cuidado a largo plazo',
    'Preliminary risk class': 'Clase de riesgo preliminar', 'Preliminary only. The underwriter makes the final call.': 'Solo preliminar. El suscriptor decide al final.',
    'Add height and weight and the class shows up here.': 'Agrega estatura y peso y la clase aparece aquí.', 'All products except Whole Life': 'Todos los productos menos Vida Entera',
    'Best possible class': 'La mejor clase posible', 'To move up a class': 'Para subir de clase', 'Still need to ask': 'Falta preguntar', 'Open guide': 'Abrir guía',
    '1 to 2 yrs ago': 'hace 1 a 2 años', '2 to 3 yrs': '2 a 3 años', '3 to 5 yrs': '3 a 5 años', '5+ yrs': '5+ años',
    'Protection questions': 'Preguntas de protección',
    'If something prematurely happened to you, would you want to make sure your family is financially protected?': 'Si a usted le pasara algo antes de tiempo, ¿querría asegurarse de que su familia quede protegida económicamente?',
    'If you required Long-Term Care due to a serious illness, would you want to make sure you are not a burden on your family?': 'Si necesitara cuidado a largo plazo por una enfermedad grave, ¿querría asegurarse de no ser una carga para su familia?',
    'Is it important to you to protect your assets from market loss?': '¿Es importante para usted proteger sus bienes de las pérdidas del mercado?',
    'Is learning how to create passive income streams important to you?': '¿Es importante para usted aprender a crear fuentes de ingreso pasivo?',
    'Family protection': 'Protección familiar', 'LTC protection': 'Protección de cuidado a largo plazo', 'Protection from market loss': 'Protección contra pérdidas del mercado', 'Passive income': 'Ingreso pasivo',
    'Family protection answer': 'Respuesta: protección familiar', 'LTC protection answer': 'Respuesta: cuidado a largo plazo', 'Protection from market loss answer': 'Respuesta: pérdidas del mercado', 'Passive income answer': 'Respuesta: ingreso pasivo',
    'Their answer': 'Su respuesta',

    // 08 expenses and savings
    'Do you keep a monthly budget?': '¿Lleva un presupuesto mensual?', 'What are your approximate total household expenses each month?': '¿Cuánto son, más o menos, los gastos totales de su hogar cada mes?',
    'Total household expenses each month': 'Gastos totales del hogar cada mes', 'Household expenses per month': 'Gastos del hogar al mes',
    'I’ll email you a budget worksheet that if you can fill out before our next meeting, I can include in your financial analysis.': 'Le voy a mandar por correo una hoja de presupuesto. Si la puede llenar antes de nuestra próxima reunión, la incluyo en su análisis financiero.',
    'Budget worksheet': 'Hoja de presupuesto', '10% of net income': '10% del ingreso neto', '10% of take home': '10% del ingreso neto', 'Minus monthly expenses': 'Menos gastos mensuales',
    'Total discretionary': 'Total disponible', 'Left over': 'Sobrante', 'left over': 'sobrante',
    'Based on what is coming in and what is going out, it looks like you should have about': 'Según lo que entra y lo que sale, parece que le deberían quedar unos',
    'left over at the end of the month. Does that sound about right?': 'al final del mes. ¿Le parece correcto?', 'Does that sound about right?': '¿Le parece correcto?',
    'Not sure? Add it up together': '¿No está seguro? Sumémoslo juntos', 'Hide the breakdown': 'Ocultar el desglose', 'Show the breakdown': 'Mostrar el desglose',
    'Quick breakdown': 'Desglose rápido', 'Rough guesses are fine. Leave blank what they do not know.': 'Un aproximado está bien. Deja en blanco lo que no sepan.',
    'from section 5': 'de la sección 5', 'from section 7': 'de la sección 7', 'Debt payments': 'Pagos de deudas', 'Insurance': 'Seguros',
    'No monthly payment in section 5 for': 'Falta el pago mensual en la sección 5 de', 'Rent': 'Renta', 'Utilities, phone, internet': 'Servicios, teléfono, internet',
    'Food': 'Comida', 'groceries and eating out': 'supermercado y restaurantes', 'Gas and car insurance': 'Gasolina y seguro de auto', 'Health and medical': 'Salud y gastos médicos',
    'Household and kids': 'Hogar e hijos', 'childcare, school, clothes': 'cuidado de niños, escuela, ropa', 'Everything else': 'Todo lo demás', 'subscriptions, giving, fun': 'suscripciones, donaciones, diversión',
    'Going out each month': 'Sale cada mes', 'Two numbers. Which one should we use?': 'Dos números. ¿Cuál usamos?', 'Their guess': 'Su cálculo', 'The breakdown': 'El desglose',
    'Based on what is coming in and what is going out, it looks like about': 'Según lo que entra y lo que sale, parece que salen unos',
    'more is going out than coming in each month. Does that sound about right?': 'más de lo que entra cada mes. ¿Le parece correcto?',
    'How much do they think is left over?': '¿Cuánto creen que les sobra?', 'Left over they think': 'Lo que creen que sobra',
    'Do you see your bank account growing or staying the same at the end of each month?': '¿Ve que su cuenta de banco crece o se queda igual al final de cada mes?',
    'Growing': 'Crece', 'Staying the same': 'Se queda igual', 'By how much?': '¿Cuánto?', 'Bank account growing, by how much': 'La cuenta crece, cuánto',
    'Most families we help save at least 10% of their net income for their financial futures. Would you like to set a goal of saving the average of 10%, more, or less?': 'La mayoría de las familias que ayudamos ahorran por lo menos el 10% de su ingreso neto para su futuro financiero. ¿Le gustaría ponerse la meta de ahorrar el promedio de 10%, más o menos?',
    'or type any amount in the box': 'o escribe cualquier monto en la casilla', 'So at': 'Entonces, con un', ', we are looking at saving': ', estaríamos ahorrando',
    'a month to help you reach your financial goals and dreams. How does that sound?': 'al mes para ayudarle a alcanzar sus metas y sueños financieros. ¿Qué le parece?', 'How does that sound?': '¿Qué le parece?',
    'Savings goal': 'Meta de ahorro', 'Savings goal more %': 'Meta de ahorro, más %', 'Savings goal less %': 'Meta de ahorro, menos %',
    'We are going to take this info and put together a great plan for you. When we get back together, if the plan is better than what you are currently doing, would there be anything stopping you from investing in your future?': 'Vamos a tomar esta información y preparar un gran plan para usted. Cuando nos volvamos a ver, si el plan es mejor que lo que hace ahora, ¿habría algo que le impida invertir en su futuro?',
    'Nothing stopping us': 'Nada nos detiene', 'Talk to spouse': 'Hablar con el cónyuge', 'Money': 'Dinero', 'Timing': 'El momento', 'Why': 'Por qué',
    'Personal introductions': 'Presentaciones personales',
    'Before we wrap up, one thing about how we work. You will never get a bill from us for any of this. The institutions we partner with compensate us, so your analysis is free. What keeps our doors open is personal introductions. Most families we help introduce us to 10 to 15 people they love. We intend to earn that.': 'Antes de terminar, algo sobre cómo trabajamos. Nunca le vamos a cobrar nada de esto. Las instituciones con las que trabajamos nos pagan, así que su análisis es gratis. Lo que mantiene nuestras puertas abiertas son las presentaciones personales. La mayoría de las familias que ayudamos nos presentan a 10 a 15 personas que quieren. Queremos ganarnos eso.',
    'As we went through this today, who came to mind who should have this same conversation?': 'Mientras hablábamos hoy, ¿quién le vino a la mente que debería tener esta misma conversación?',
    'Who is the person you admire most financially that you know personally?': '¿Quién es la persona que más admira financieramente y que conoce personalmente?',
    'Admire most': 'La que más admira',
    'Ask it every time. Over time it moves your introductions into more affluent markets.': 'Pregúntalo siempre. Con el tiempo lleva tus presentaciones a mercados con más recursos.',
    'At Step 5, for each name, ask for the introduction:': 'En el Paso 5, por cada nombre, pide la presentación:',
    'Would you be comfortable introducing us by text or email? You could say I work with a team that helps families and business owners find gaps, coordinate resources, and make informed decisions. I would simply like to learn what matters to them and see whether a second conversation makes sense.': '¿Se sentiría cómodo presentándonos por mensaje de texto o correo electrónico? Puede decir que trabajo con un equipo que ayuda a familias y dueños de negocios a encontrar lo que les falta, coordinar recursos y tomar decisiones informadas. Solo me gustaría saber qué es importante para ellos y ver si tiene sentido una segunda conversación.',
    'Came to mind': 'Le vino a la mente', 'Ask one at a time. Talk about each name before the next one.': 'Pregunta uno a la vez. Habla de cada nombre antes del siguiente.',
    'Is it ok if I ask you a few questions to see if maybe someone comes to mind?': '¿Está bien si le hago unas preguntas para ver si le viene alguien a la mente?',
    'Who do you know who just changed jobs and left a 401(k) behind?': '¿A quién conoce que acaba de cambiar de trabajo y dejó un 401(k) atrás?',
    'Who do you know who’s retiring in the next few years?': '¿A quién conoce que se va a jubilar en los próximos años?',
    'Who do you know who just got a big bonus or a raise?': '¿A quién conoce que acaba de recibir un buen bono o un aumento?',
    'Who do you know who has inherited money, or likely will in the next few years?': '¿A quién conoce que heredó dinero, o que probablemente herede en los próximos años?',
    'Who do you know who’s starting a business, or thinking about it?': '¿A quién conoce que está empezando un negocio, o lo está pensando?',
    'Changed jobs': 'Cambió de trabajo', 'Retiring': 'Se jubila', 'Bonus or raise': 'Bono o aumento', 'Inheritance': 'Herencia', 'Starting a business': 'Empieza un negocio',
    'How they know them': 'De dónde los conoce', 'Why they came to mind': 'Por qué le vinieron a la mente', 'Why them': 'Por qué ellos', 'Event': 'Evento', 'Their category': 'Su categoría',
    'Sister, coworker...': 'Hermana, compañero de trabajo...', '+ Add a name': '+ Agregar un nombre', '+ Name': '+ Nombre', 'Remove this name': 'Quitar este nombre',
    'No phone numbers yet. No push. You come back to these names at Step 5.': 'Todavía sin números de teléfono. Sin presionar. Regresas a estos nombres en el Paso 5.',
    'Business partner': 'Socio de negocio', 'Business partner name': 'Nombre del socio de negocio', 'Who do you know who is really good at their job, yet wants more?': '¿A quién conoce que es muy bueno en su trabajo, pero quiere más?',
    'If they hesitate, ask about it once. If they hesitate a second time, back off: “Understood. Just know I’m never too busy for someone you care about. Fair enough?”': 'Si dudan, pregunta una vez. Si dudan otra vez, no insistas: “Entendido. Solo sepa que nunca estoy demasiado ocupado para alguien que usted quiere. ¿Le parece justo?”',
    'Driven Person How Known': 'Socio: de dónde lo conoce', 'Driven Person Why': 'Socio: por qué',

    // 09 next meeting
    'Return date': 'Fecha de regreso', 'Hour': 'Hora', 'Min': 'Min', 'Their state': 'Su estado', 'NC or North Carolina': 'NC o North Carolina', 'State': 'Estado',
    'Their time zone': 'Su zona horaria', 'Their time': 'Su hora', 'Your time': 'Tu hora', 'Same clock as you.': 'La misma hora que tú.', 'same clock': 'misma hora',
    'Type their state and the time zone picks itself.': 'Escribe su estado y la zona horaria se elige sola.', 'Add the date, hour and AM/PM to see the meeting in both time zones.': 'Agrega la fecha, la hora y AM/PM para ver la reunión en las dos zonas horarias.',
    'Hawaii': 'Hawái', 'Alaska': 'Alaska', 'Pacific': 'Pacífico', 'Mountain': 'Montaña', 'Central': 'Centro', 'Eastern': 'Este',
    'Hawaii time': 'hora de Hawái', 'Alaska time': 'hora de Alaska', 'Pacific time': 'hora del Pacífico', 'Mountain time': 'hora de la Montaña', 'Central time': 'hora del Centro', 'Eastern time': 'hora del Este',
    'Eastern Time': 'hora del Este', 'Central Time': 'hora del Centro', 'Mountain Time': 'hora de la Montaña', 'Pacific Time': 'hora del Pacífico', 'AM or PM': 'AM o PM', 'AM / PM': 'AM / PM',
    'Return time (hour)': 'Hora de regreso', 'Return time (min)': 'Minutos de regreso', 'Time zone': 'Zona horaria',

    // 10 notes
    'Recommendations': 'Recomendaciones', 'Recommendation 1': 'Recomendación 1', 'Recommendation 2': 'Recomendación 2', 'Recommendation 3': 'Recomendación 3',

    // math rail
    'Spouse needs': 'Cónyuge necesita', 'Debt': 'Deudas', 'Total': 'Total', 'FNA': 'FNA',

    // email card (section 09)
    'Email them': 'Mándales un correo', 'Send the confirmation': 'Manda la confirmación', 'To': 'Para', 'Subject': 'Asunto', 'Message': 'Mensaje',
    'You can change anything in the message before you send it.': 'Puedes cambiar lo que quieras del mensaje antes de mandarlo.',
    'Start the message over': 'Empezar el mensaje de nuevo', 'Your info, saved on this computer': 'Tus datos, guardados en esta computadora',
    'Your name': 'Tu nombre', 'Your phone': 'Tu teléfono', 'Your booking link (optional)': 'Tu enlace para agendar (opcional)',
    'Open in Gmail': 'Abrir en Gmail', 'Open in my mail app': 'Abrir en mi app de correo', 'Outlook, Apple Mail, Windows Mail': 'Outlook, Apple Mail, Correo de Windows', 'Copy it': 'Copiarlo',
    'Copied. Paste it into any email.': 'Copiado. Pégalo en cualquier correo.', 'Nothing sends until you press Send in your email.': 'Nada se manda hasta que presiones Enviar en tu correo.',
    'Add their email in section 01 first.': 'Primero agrega su correo en la sección 01.', 'Go to email': 'Ir al correo', 'Their email': 'Su correo',


    // capture bar ("Filled in" notes)
    'Goal': 'Meta', 'Bank account grows by': 'La cuenta crece', 'Has a living trust': 'Tiene fideicomiso en vida', 'Has a will': 'Tiene testamento', 'Keeps a budget': 'Lleva presupuesto',
    'Loan': 'Préstamo', 'Medical debt': 'Deuda médica', 'Tax debt': 'Deuda de impuestos', 'Monthly take home': 'Neto mensual', 'None': 'Ninguno', 'Other Goals': 'Otras metas',
    'Notes (all 10 intro lines full)': 'Notas (las 10 líneas de presentaciones están llenas)', 'Notes (all 4 dependent rows full)': 'Notas (las 4 líneas de dependientes están llenas)',
    'Savings goal %': 'Meta de ahorro %', 'Savings goal 10%': 'Meta de ahorro 10%', 'Savings goal: less': 'Meta de ahorro: menos', 'Savings goal: more': 'Meta de ahorro: más', 'Traditional IRA': 'IRA tradicional',
    'Account type': 'Tipo de cuenta', 'Another child': 'Otro hijo', 'Coverage outside job': 'Cobertura fuera del trabajo', 'Had it for': 'La tiene desde hace', 'Health rating': 'Calificación de salud',
    'Height (ft)': 'Estatura (pies)', 'Height (in)': 'Estatura (pulgadas)', 'How often paid': 'Cada cuánto le pagan', 'Monthly cost': 'Costo mensual', 'Old account balance': 'Saldo de cuenta anterior',
    'Other accounts': 'Otras cuentas', 'Other income per month': 'Otro ingreso al mes', 'Other income source': 'Fuente de otro ingreso', 'Pension administrator': 'Administrador de la pensión',
    'Plan type': 'Tipo de plan', 'Retire at age': 'Jubilarse a los', 'Smokes': 'Fuma', 'Tax free accounts': 'Cuentas libres de impuestos', 'Type': 'Tipo', 'Medications': 'Medicamentos',
    'Old account': 'Cuenta anterior', 'Introduction': 'Presentación', 'Dependent': 'Dependiente', 'left': 'sobra', '10K or 10-15K': '10K o 10-15K', 'Weekly': 'Semanal',
    'Copied': 'Copiado',
    'All 10 lines are full. Put the rest in Notes.': 'Las 10 líneas están llenas. Pon el resto en Notas.', 'Add the prospect name first.': 'Primero agrega el nombre del prospecto.',
    'Already saved': 'Ya está guardado', 'Open the saved one': 'Abrir el guardado', 'Keep both': 'Quedarme con los dos', 'Building…': 'Preparando…',
    '1 follow-up line from your Notes is in the message, reworded for the client.': '1 línea de seguimiento de tus Notas está en el mensaje (en inglés se reescribe para el cliente; en español va como la escribiste).',
    // language switch
    'Language': 'Idioma',
  };

  /* headlines with an italic word: whole line at once so the word order works in Spanish */
  const H = {
    'Who is at the table': 'Quién está en la <em>mesa</em>', 'What stood out': 'Lo que más <em>destacó</em>', 'Goals and dreams': 'Metas y <em>sueños</em>',
    'Retirement goals': 'Metas de <em>jubilación</em>', 'Estate and debt': 'Herencia y <em>deudas</em>', 'Take home pay': 'Ingreso <em>neto</em>',
    'Protect the family': 'Proteger a la <em>familia</em>', 'What is left over': 'Lo que <em>sobra</em>', 'Back together': 'Volver a <em>vernos</em>',
    'Notes and recommendations': 'Notas y <em>recomendaciones</em>',
  };

  /* numbered rows: "Debt 3 balance", "Dependent 2 age", "Plan 2 company" */
  const NUM = { 'Debt': 'Deuda', 'Dependent': 'Dependiente', 'Introduction': 'Presentación', 'Intro': 'Presentación', 'Old account': 'Cuenta anterior', 'Plan': 'Plan', 'Account': 'Cuenta', 'Recommendation': 'Recomendación' };
  const REST = {
    'balance': 'saldo', 'interest rate': 'tasa de interés', 'monthly payment': 'pago mensual', 'type': 'tipo', 'M/F': 'sexo', 'age': 'edad', 'date of birth': 'fecha de nacimiento',
    'name': 'nombre', 'event': 'evento', 'How Known': 'de dónde lo conoce', 'Why': 'por qué', 'employer': 'empleador', 'company': 'compañía', 'coverage': 'cobertura',
    'had it how long': 'hace cuánto lo tiene', 'monthly cost': 'costo mensual',
  };
  const ACCT = { 'balance': 'saldo', 'contribution $': 'aporte $', 'contribution %': 'aporte %', 'employer match $': 'aporte del empleador $', 'employer match %': 'aporte del empleador %' };
  const plural = (n, one, many) => (Number(n) === 1 ? one : many);
  const P = [
    [/^(Debt|Dependent|Introduction|Intro|Old account|Plan|Account|Recommendation) (\d+)(?: (.+))?$/, (m) => `${NUM[m[1]]} ${m[2]}${m[3] ? ': ' + (REST[m[3]] || tr(m[3]) || m[3]) : ''}`],
    [/^(401\(k\)|403\(b\)|457|Other) (balance|contribution \$|contribution %|employer match \$|employer match %)$/, (m) => `${m[1] === 'Other' ? 'Otra cuenta' : m[1]}: ${ACCT[m[2]]}`],
    [/^(.+) needs$/, (m) => `${m[1] === 'Prospect' ? 'Prospecto' : m[1] === 'Spouse' ? 'Cónyuge' : m[1]} necesita`],
    [/^for (.+)$/, (m) => `para ${m[1]}`],
    [/^They are ([\d.]+) hours? (behind|ahead of) you\.$/, (m) => `Están ${m[1]} hora${m[1] === '1' ? '' : 's'} ${m[2] === 'behind' ? 'atrás de' : 'adelante de'} ti.`],
    [/^(\d+) names? so far$/, (m) => `${m[1]} ${plural(m[1], 'nombre', 'nombres')} hasta ahora`],
    [/^(\d+) intro names?$/, (m) => `${m[1]} ${plural(m[1], 'nombre', 'nombres')} de presentación`],
    [/^(\d+) follow-up lines from your Notes are in the message, reworded for the client\.$/, (m) => `${m[1]} líneas de seguimiento de tus Notas están en el mensaje (en inglés se reescriben para el cliente; en español van como las escribiste).`],
    [/^Saving goal at (.+)$/, (m) => `Meta de ahorro de ${m[1]}`],
    [/^(.+) is already in your clients\. Keep working there so you do not end up with two copies\.$/, (m) => `${m[1]} ya está en tus clientes. Sigue trabajando ahí para no tener dos copias.`],
    [/^Updated (.+) with (.+) \(no second copy\)$/, (m) => `Se actualizó ${m[1]} con ${m[2]} (sin segunda copia)`],
    [/^Loaded (\d+) answers from (.+)$/, (m) => `Se cargaron ${m[1]} respuestas de ${m[2]}`],
    [/^Could not build the PDF: (.*)$/, (m) => `No se pudo crear el PDF: ${m[1]}`],
    [/^Could not build the MyWFG sheet: (.*)$/, (m) => `No se pudo crear la Hoja MyWFG: ${m[1]}`],
    [/^That PDF could not be read: (.*)$/, (m) => `Ese PDF no se pudo leer: ${m[1]}`],
    [/^edited (.+)$/, (m) => `editado ${m[1]}`],
    [/^(Auto-saved|Saved) at (.+) on this device\. Every change saves as you type\.$/, (m) => `${m[1] === 'Saved' ? 'Guardado' : 'Guardado solo'} a las ${m[2]} en este aparato. Cada cambio se guarda mientras escribes.`],
    [/^(Auto-saved|Saved) (\d.*)$/, (m) => `${m[1] === 'Saved' ? 'Guardado' : 'Guardado solo'} ${m[2]}`],
    [/^([\d,]+) \((\d+) kids?\)$/, (m) => `${m[1]} (${m[2]} ${plural(m[2], 'hijo', 'hijos')})`],
    [/^([\d.]+K) per kid$/, (m) => `${m[1]} por hijo`],
    [/^(.+) is open\. Everything you typed is here\.$/, (m) => `${m[1]} está abierto. Todo lo que escribiste está aquí.`],
    [/^Delete (.+) from this device\? This cannot be undone\.$/, (m) => `¿Borrar a ${m[1] === 'this client' ? 'este cliente' : m[1]} de este aparato? No se puede deshacer.`],
    [/^Build: (.+) at (.+), (\d+) lbs\.(.*)$/, (m) => `Peso y estatura: ${m[1]} a ${m[2]}, ${m[3]} lb.${m[4]}`],
    [/^BMI ([\d.]+)\.(.*)$/, (m) => `IMC ${m[1]}.${m[2]}`],
    [/^Guide (.+), all products except Whole Life$/, (m) => `Guía ${m[1]}, todos los productos menos Vida Entera`],
    [/^Guide (.+), Term and IUL$/, (m) => `Guía ${m[1]}, Temporal e IUL`],
  ];

  const ENT = { '&ldquo;': '“', '&rdquo;': '”', '&rsquo;': '’', '&lsquo;': '‘', '&amp;': '&', '&middot;': '·', '&hellip;': '…' };
  const norm = (s) => String(s).replace(/&[a-z]+;/g, (e) => ENT[e] || e).replace(/\s+/g, ' ').trim();

  /* English phrase to Spanish, or null when we do not know it (then it stays English) */
  function tr(s) {
    s = norm(s);
    if (!s || !/[A-Za-z]/.test(s)) return null;
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (const [re, fn] of P) { const m = re.exec(s); if (m) return fn(m); }
    // “Question?” then a note after it
    let m = /^“(.+?)”\s*(.*)$/.exec(s);
    if (m) { const q = tr(m[1]); const rest = m[2] ? tr(m[2]) : ''; if (q != null || rest) return `“${q ?? m[1]}”${m[2] ? ' ' + (rest || m[2]) : ''}`; }
    // "Label:" and "Label: value" (the value stays as typed unless it is a known word)
    m = /^(.+?):\s*(.*)$/.exec(s);
    if (m && !/^\d/.test(m[1])) { const l = tr(m[1]); if (l != null) return m[2] ? `${l}: ${tr(m[2]) ?? m[2]}` : `${l}:`; }
    // "Juan · Coverage outside job" and "11/29 · 2 intro names · edited ..."
    if (s.includes(' · ')) { let hit = false; const out = s.split(' · ').map((p) => { const t = tr(p); if (t != null) { hit = true; return t; } return p; }); if (hit) return out.join(' · '); }
    return null;
  }

  /* ---------- the layer ---------- */
  const TX = new WeakMap(), AT = new WeakMap(), HX = new WeakMap();
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const skip = (el) => !el || el.closest('script,style,textarea,[data-noi18n],[contenteditable="true"]');
  function doText(n) {
    const v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return;
    const p = n.parentElement; if (skip(p)) return;
    const rec = TX.get(n), en = rec && v === rec.es ? rec.en : v;
    if (lang === 'es') {
      const t = tr(en); if (t == null) { if (rec && v === rec.es) n.nodeValue = en; return; }
      const es = en.match(/^\s*/)[0] + t + en.match(/\s*$/)[0];
      TX.set(n, { en, es }); if (v !== es) n.nodeValue = es;
    } else if (rec && v === rec.es) n.nodeValue = rec.en;
  }
  function doAttr(el, a) {
    if (el.closest('[data-noi18n]')) return;
    const v = el.getAttribute(a); if (v == null) return;
    let m = AT.get(el); if (!m) AT.set(el, (m = {}));
    const rec = m[a], en = rec && v === rec.es ? rec.en : v;
    if (lang === 'es') { const t = tr(en); if (t == null) return; m[a] = { en, es: t }; if (v !== t) el.setAttribute(a, t); }
    else if (rec && v === rec.es) el.setAttribute(a, rec.en);
  }
  function doHead(h) {
    const rec = HX.get(h);
    if (lang === 'es') {
      if (rec && h.innerHTML === rec.es) return;
      const t = H[norm(h.textContent)]; if (!t) return;
      HX.set(h, { en: h.innerHTML, es: t }); h.innerHTML = t;
    } else if (rec && h.innerHTML === rec.es) h.innerHTML = rec.en;
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    if (root.matches('h1,h2')) doHead(root);
    root.querySelectorAll('h1,h2').forEach(doHead);
    ATTRS.forEach((a) => { if (root.hasAttribute(a)) doAttr(root, a); root.querySelectorAll(`[${a}]`).forEach((el) => doAttr(el, a)); });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) doText(n);
  }
  let busy = false;
  const mo = new MutationObserver((ms) => {
    if (lang !== 'es' || busy) return;
    busy = true;
    try {
      for (const m of ms) {
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttr(m.target, m.attributeName);
        else { m.addedNodes.forEach(walk); const h = m.target.closest && m.target.closest('h1,h2'); if (h) doHead(h); }
      }
    } finally { busy = false; }
  });

  function set(l) {
    l = l === 'es' ? 'es' : 'en';
    if (l === lang) return;
    lang = l;
    document.documentElement.lang = l;
    busy = true; try { walk(document.body); } finally { busy = false; }
    document.body.classList.toggle('es', l === 'es');
  }
  function start() { mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }

  // pop-up questions (Delete this client?) in the same language
  const _confirm = window.confirm.bind(window), _alert = window.alert.bind(window);
  window.confirm = (msg) => _confirm(lang === 'es' ? tr(msg) || msg : msg);
  window.alert = (msg) => _alert(lang === 'es' ? tr(msg) || msg : msg);

  root.FNAI18N = { get lang() { return lang; }, set, start, tr: (s) => (lang === 'es' ? tr(s) : null), trAny: tr, LOC, D, H };
})(window);
