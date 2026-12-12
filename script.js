
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

let chatHistory = [];
let userName = localStorage.getItem("chatUserName") || "Friend";

const knowledge = [
{
keys:["hello","hi","hey","namaste","hii","hlo","helo","namaskar"],
answer:"Hello! Kaise ho? 😊 Aaj kya seekhna ya discuss karna chahte ho?"
},
{
keys:["who are you","tum kaun ho","aap kaun ho","your name","tumhara naam","what is your name"],
answer:"Main tumhara AI chatbot hoon. Main studies, science, maths, computer, English, general knowledge aur daily life ke questions mein help kar sakta hoon."
},
{
keys:["how are you","kaise ho","kaisi ho","kya haal hai"],
answer:"Main bilkul ready hoon tumhari help karne ke liye! Tum kaise ho?"
},
{
keys:["thank you","thanks","shukriya","dhanyawad","thankyou"],
answer:"You're welcome! 😊 Jab bhi help chahiye, pooch sakte ho."
},
{
keys:["bye","goodbye","see you","tata","alvida"],
answer:"Bye! Apna khayal rakhna. Phir milenge!"
},
{
keys:["what can you do","tum kya kar sakte ho","help me","help karo"],
answer:"Main English, Hindi, Hinglish mein questions samajhne ki koshish karta hoon. Main Maths, Science, Computer, Programming, GK, study tips aur daily-life topics mein help kar sakta hoon."
},
{
keys:["good morning","suprabhat"],
answer:"Good morning! Aaj ka din productive banate hain. ☀️"
},
{
keys:["good night","shubh ratri"],
answer:"Good night! Achhi neend lena aur kal fresh mind ke saath start karna."
},

{
keys:["noun","sangya"],
answer:"Noun is the name of a person, place, animal, thing or idea. Hindi mein ise Sangya kehte hain. Examples: Ram, Patna, Dog, Book, Honesty."
},
{
keys:["pronoun","sarvanam"],
answer:"Pronoun is a word used instead of a noun. Hindi mein Sarvanam. Examples: I, We, You, He, She, It, They."
},
{
keys:["verb","kriya"],
answer:"A verb is a word that describes an action or state. Examples: Run, Eat, Write, Sleep, Is, Are, Have. Hindi mein ise Kriya kehte hain."
},
{
keys:["adjective","visheshan"],
answer:"An adjective describes a noun or pronoun. Examples: Beautiful girl, Tall building, Red flower, Intelligent student."
},
{
keys:["adverb","kriyavisheshan"],
answer:"An adverb describes a verb, adjective or another adverb. Examples: Slowly, Quickly, Very, Carefully. Example: She runs quickly."
},
{
keys:["preposition","sambandh suchak"],
answer:"A preposition shows the relationship of a noun or pronoun with another word. Examples: In, On, At, Under, Behind, Between, Near."
},
{
keys:["conjunction","samuchchay bodhak"],
answer:"A conjunction joins words, phrases or sentences. Examples: And, But, Or, Because, Although, So."
},
{
keys:["interjection","vismayadibodhak"],
answer:"An interjection expresses sudden emotions. Examples: Wow!, Alas!, Hurrah!, Oh!, Ouch!"
},
{
keys:["article","a an the"],
answer:"English has three articles: A, An and The. A is used before a consonant sound, An before a vowel sound and The for a particular person or thing. Examples: a book, an apple, the Sun."
},
{
keys:["tenses","tense","kaal"],
answer:"There are three main tenses: Present, Past and Future. Each has four forms: Simple, Continuous, Perfect and Perfect Continuous. Total 12 tense forms."
},
{
keys:["simple present","present indefinite"],
answer:"Structure: Subject + V1(s/es) + Object. Example: She plays cricket. Hindi: Vah cricket khelti hai. It describes habits, facts and regular actions."
},
{
keys:["present continuous"],
answer:"Structure: Subject + is/am/are + V-ing + Object. Example: I am studying. Hindi: Main padh raha/rahi hoon."
},
{
keys:["present perfect"],
answer:"Structure: Subject + has/have + V3 + Object. Example: She has completed her work. Hindi: Usne apna kaam poora kar liya hai."
},
{
keys:["present perfect continuous"],
answer:"Structure: Subject + has/have been + V-ing + since/for. Example: I have been studying for two hours."
},
{
keys:["simple past","past indefinite"],
answer:"Structure: Subject + V2 + Object. Example: He went to school. Hindi: Vah school gaya."
},
{
keys:["past continuous"],
answer:"Structure: Subject + was/were + V-ing. Example: They were playing football."
},
{
keys:["past perfect"],
answer:"Structure: Subject + had + V3. Example: She had finished her homework."
},
{
keys:["past perfect continuous"],
answer:"Structure: Subject + had been + V-ing + since/for. Example: He had been working for three hours."
},
{
keys:["simple future","future indefinite"],
answer:"Structure: Subject + will + V1. Example: I will study tomorrow. Hindi: Main kal padhunga/padhungi."
},
{
keys:["future continuous"],
answer:"Structure: Subject + will be + V-ing. Example: I will be studying."
},
{
keys:["future perfect"],
answer:"Structure: Subject + will have + V3. Example: She will have completed the work."
},
{
keys:["future perfect continuous"],
answer:"Structure: Subject + will have been + V-ing + since/for. Example: By evening, I will have been studying for five hours."
},
{
keys:["active voice","active"],
answer:"Active Voice mein subject khud action karta hai. Example: Ram writes a letter. Yahan Ram action kar raha hai."
},
{
keys:["passive voice","passive"],
answer:"Passive Voice mein focus action ya object par hota hai. Example: A letter is written by Ram. Structure tense ke according change hota hai."
},
{
keys:["direct speech","indirect speech","narration"],
answer:"Direct Speech mein kisi ke exact words quotation marks mein likhte hain. Indirect Speech mein un words ko apne sentence mein report karte hain. Example: He said, 'I am happy.' → He said that he was happy."
},
{
keys:["modal verbs","modals","modal"],
answer:"Modal verbs helping verbs hote hain jo ability, permission, possibility, advice ya necessity batate hain. Examples: Can, Could, May, Might, Must, Should, Would, Will."
},
{
keys:["subject verb agreement"],
answer:"Subject-Verb Agreement ka rule hai ki verb subject ke number aur person ke according hoti hai. Example: He plays. They play."
},
{
keys:["synonym","synonyms"],
answer:"Synonyms are words with similar meanings. Examples: Happy–Glad, Big–Large, Beautiful–Pretty, Begin–Start."
},
{
keys:["antonym","antonyms"],
answer:"Antonyms are words with opposite meanings. Examples: Hot–Cold, Good–Bad, Day–Night, Accept–Reject."
},
{
keys:["question tag"],
answer:"Question tags are short questions added at the end of a statement. Example: You are a student, aren't you? She is smart, isn't she?"
},
{
keys:["degree of comparison","degrees"],
answer:"There are three degrees of comparison: Positive, Comparative and Superlative. Example: Tall, Taller, Tallest."
},
{
keys:["conditional sentences","conditionals"],
answer:"Conditional sentences express a condition and its result. Four common types are Zero, First, Second and Third Conditional."
},
{
keys:["clause","clauses"],
answer:"A clause is a group of words containing a subject and a verb. Main types include Independent Clause and Dependent Clause."
},
{
keys:["sentence","types of sentence"],
answer:"A sentence is a group of words expressing a complete thought. Types: Assertive, Interrogative, Imperative, Exclamatory and Optative."
},

{
keys:["physics","what is physics","bhautiki"],
answer:"Physics is the branch of science that studies matter, energy, motion, force, light, sound, electricity and natural phenomena."
},
{
keys:["chemistry","what is chemistry","rasayan vigyan"],
answer:"Chemistry is the branch of science that studies matter, its composition, properties, structure and changes."
},
{
keys:["biology","what is biology","jeev vigyan"],
answer:"Biology is the scientific study of living organisms, including plants, animals, microorganisms and humans."
},
{
keys:["force","bal"],
answer:"Force is a push or pull that can change the state of motion, direction or shape of an object. SI unit: Newton (N)."
},
{
keys:["motion","gati"],
answer:"Motion is the change in position of an object with time relative to a reference point."
},
{
keys:["speed","chal"],
answer:"Speed is the distance travelled per unit time. Formula: Speed = Distance / Time. SI unit: metre per second (m/s)."
},
{
keys:["velocity"],
answer:"Velocity is displacement per unit time in a particular direction. It is a vector quantity."
},
{
keys:["acceleration"],
answer:"Acceleration is the rate of change of velocity with time. Formula: a = (v-u)/t. SI unit: m/s²."
},
{
keys:["gravity","gravitational force","gurutvakarshan"],
answer:"Gravity is the attractive force between objects having mass. Earth's gravity pulls objects towards its centre."
},
{
keys:["newton first law","first law of motion"],
answer:"Newton's First Law: An object remains at rest or in uniform straight-line motion unless acted upon by an external unbalanced force. It is also called the Law of Inertia."
},
{
keys:["newton second law","second law of motion"],
answer:"Newton's Second Law: Force is equal to the rate of change of momentum. For constant mass, F = m × a."
},
{
keys:["newton third law","third law of motion"],
answer:"Newton's Third Law: For every action, there is an equal and opposite reaction."
},
{
keys:["energy","urja"],
answer:"Energy is the capacity to do work. SI unit is Joule (J). Common forms include kinetic, potential, thermal, chemical and electrical energy."
},
{
keys:["kinetic energy"],
answer:"Kinetic Energy is the energy possessed by an object due to its motion. Formula: KE = 1/2 mv²."
},
{
keys:["potential energy"],
answer:"Potential Energy is stored energy due to position or configuration. Near Earth's surface: PE = mgh."
},
{
keys:["light","prakash"],
answer:"Light is a form of electromagnetic radiation that enables us to see objects. In vacuum, its speed is approximately 3 × 10⁸ m/s."
},
{
keys:["reflection of light","reflection"],
answer:"Reflection is the bouncing back of light from a surface. Angle of incidence equals angle of reflection."
},
{
keys:["refraction of light","refraction"],
answer:"Refraction is the bending of light when it passes from one medium to another due to a change in speed."
},
{
keys:["sound","dhwani"],
answer:"Sound is a mechanical wave produced by vibrations. It needs a medium to travel and cannot travel through a vacuum."
},
{
keys:["electricity","vidyut"],
answer:"Electricity is associated with electric charges and their movement. Electric current is measured in Ampere (A)."
},
{
keys:["ohms law","ohm law"],
answer:"Ohm's Law states that at constant temperature, current is directly proportional to voltage. Formula: V = I × R."
},
{
keys:["atom","paramanu"],
answer:"An atom is the smallest unit of an element that retains its chemical identity. It contains protons, neutrons and electrons."
},
{
keys:["molecule","anu"],
answer:"A molecule is a group of two or more atoms chemically bonded together. Examples: O₂, H₂O and CO₂."
},
{
keys:["element","tatva"],
answer:"An element is a pure substance made of only one type of atom. Examples: Hydrogen, Oxygen, Iron and Gold."
},
{
keys:["compound","yaugik"],
answer:"A compound is a pure substance formed when two or more elements chemically combine in a fixed ratio. Example: Water (H₂O)."
},
{
keys:["periodic table"],
answer:"The Periodic Table arranges chemical elements according to increasing atomic number. It has 7 periods and 18 groups."
},
{
keys:["acid","amla"],
answer:"Acids release hydrogen ions in aqueous solution. Many acids have pH below 7. Examples: Hydrochloric acid and citric acid."
},
{
keys:["base","alkali","kshar"],
answer:"Bases accept hydrogen ions or release hydroxide ions in aqueous solution. Many bases have pH above 7. Example: Sodium hydroxide."
},
{
keys:["ph scale","ph value"],
answer:"The pH scale measures how acidic or basic an aqueous solution is. At 25°C, pH 7 is neutral, below 7 is acidic and above 7 is basic."
},
{
keys:["chemical reaction"],
answer:"A chemical reaction is a process in which substances change into new substances. Reactants form products."
},
{
keys:["cell","koshika"],
answer:"The cell is the basic structural and functional unit of life. Organisms may be unicellular or multicellular."
},
{
keys:["nucleus"],
answer:"The nucleus is a cell organelle that contains most of the cell's genetic material and controls many cell activities."
},
{
keys:["mitochondria","mitochondrion"],
answer:"Mitochondria produce most of the usable energy in many eukaryotic cells through cellular respiration. They are often called the powerhouse of the cell."
},
{
keys:["photosynthesis","prakash sanshleshan"],
answer:"Photosynthesis is the process by which green plants use sunlight, carbon dioxide and water to make glucose and release oxygen."
},
{
keys:["respiration","cellular respiration"],
answer:"Cellular respiration is the process by which cells release energy from food molecules, often using oxygen."
},
{
keys:["dna"],
answer:"DNA stands for Deoxyribonucleic Acid. It stores hereditary genetic information in most living organisms."
},
{
keys:["rna"],
answer:"RNA stands for Ribonucleic Acid. It plays important roles in gene expression and protein synthesis."
},
{
keys:["heart","dil"],
answer:"The human heart is a muscular organ that pumps blood throughout the body. It has four chambers: two atria and two ventricles."
},
{
keys:["brain","dimag"],
answer:"The brain is the main control organ of the nervous system. It helps manage thinking, memory, movement, emotions and body functions."
},
{
keys:["blood","rakta"],
answer:"Blood transports oxygen, nutrients, hormones and waste products. Its main components are plasma, red blood cells, white blood cells and platelets."
},
{
keys:["kidney","gurda"],
answer:"Kidneys filter blood, remove waste products and help regulate water, salts and blood pressure. Humans usually have two kidneys."
},
{
keys:["lungs","fefde"],
answer:"Lungs are organs of the respiratory system. They exchange oxygen and carbon dioxide between air and blood."
},
{
keys:["digestive system","pachan tantra"],
answer:"The digestive system breaks food into smaller substances that the body can absorb. It includes the mouth, oesophagus, stomach, intestines and associated organs."
},
{
keys:["vitamins"],
answer:"Vitamins are nutrients needed in small amounts for normal body functions. Major vitamins include A, B-complex, C, D, E and K."
},
{
keys:["solar system","saur mandal"],
answer:"The Solar System consists of the Sun, eight planets, dwarf planets, moons, asteroids, comets and other objects."
},
{
keys:["planets","planet"],
answer:"The eight planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."
},
{
keys:["environment","paryavaran"],
answer:"The environment includes living and non-living surroundings. It includes air, water, land, plants, animals and human activities."
},
{
keys:["climate change","global warming"],
answer:"Climate change refers to long-term changes in Earth's climate. Human activities, especially greenhouse gas emissions, are a major cause of recent global warming."
},

{
keys:["mathematics","maths","ganit"],
answer:"Mathematics is the study of numbers, quantities, structures, shapes, patterns and logical relationships."
},
{
keys:["algebra","beejganit"],
answer:"Algebra uses letters and symbols to represent numbers and quantities. Example: x + 5 = 10, so x = 5."
},
{
keys:["geometry","rekhaganit"],
answer:"Geometry is the branch of mathematics that studies shapes, sizes, angles, lines, surfaces and solids."
},
{
keys:["percentage","pratishat"],
answer:"Percentage means per hundred. Formula: Percentage = (Part / Whole) × 100. Example: 20 out of 100 = 20%."
},
{
keys:["profit and loss","profit","loss"],
answer:"Profit = Selling Price − Cost Price, when SP is greater than CP. Loss = Cost Price − Selling Price, when CP is greater than SP."
},
{
keys:["simple interest"],
answer:"Simple Interest = (Principal × Rate × Time) / 100. Amount = Principal + Simple Interest."
},
{
keys:["compound interest"],
answer:"Compound Interest = P(1 + R/100)^T − P, when interest is compounded annually. P is principal, R is annual rate and T is time in years."
},
{
keys:["average","ausat"],
answer:"Average = Sum of all observations / Number of observations."
},
{
keys:["ratio","proportion","anupat"],
answer:"A ratio compares two quantities by division. Example: 2:3. A proportion states that two ratios are equal."
},
{
keys:["prime number","abhajya"],
answer:"A prime number is a natural number greater than 1 with exactly two positive factors: 1 and itself. Examples: 2, 3, 5, 7, 11."
},
{
keys:["composite number"],
answer:"A composite number is a natural number greater than 1 that has more than two positive factors. Examples: 4, 6, 8, 9, 10."
},
{
keys:["even number"],
answer:"An even number is an integer divisible by 2 without a remainder. Examples: 2, 4, 6, 8, 10."
},
{
keys:["odd number"],
answer:"An odd number is an integer that is not divisible by 2 without a remainder. Examples: 1, 3, 5, 7, 9."
},
{
keys:["pythagoras theorem","pythagorean theorem"],
answer:"Pythagoras Theorem: In a right-angled triangle, the square of the hypotenuse equals the sum of squares of the other two sides. a² + b² = c²."
},
{
keys:["trigonometry","trigonometric"],
answer:"Trigonometry studies relationships between angles and sides of triangles. Basic ratios: sin θ = Perpendicular/Hypotenuse, cos θ = Base/Hypotenuse, tan θ = Perpendicular/Base."
},
{
keys:["sin table","trigonometry table"],
answer:"Standard values: sin 0°=0, sin 30°=1/2, sin 45°=1/√2, sin 60°=√3/2, sin 90°=1. Cos values are in reverse order."
},
{
keys:["area of circle"],
answer:"Area of a circle = πr², where r is the radius."
},
{
keys:["circumference of circle"],
answer:"Circumference of a circle = 2πr or πd, where r is radius and d is diameter."
},
{
keys:["area of triangle"],
answer:"Area of a triangle = 1/2 × Base × Height."
},
{
keys:["area of rectangle"],
answer:"Area of a rectangle = Length × Breadth."
},
{
keys:["area of square"],
answer:"Area of a square = Side × Side = Side²."
},
{
keys:["perimeter"],
answer:"Perimeter is the total length of the boundary of a two-dimensional shape. For a rectangle: 2(Length + Breadth)."
},
{
keys:["matrix","matrices"],
answer:"A matrix is a rectangular arrangement of numbers or elements in rows and columns. The order of a matrix is written as rows × columns."
},
{
keys:["determinant"],
answer:"A determinant is a scalar value associated with a square matrix. For a 2×2 matrix [[a,b],[c,d]], determinant = ad − bc."
},

{
keys:["computer","computer kya hai","what is computer"],
answer:"A computer is an electronic device that accepts data, processes it according to instructions, stores information and produces output."
},
{
keys:["cpu","central processing unit"],
answer:"CPU stands for Central Processing Unit. It executes instructions and performs processing. Its main components include ALU, Control Unit and registers."
},
{
keys:["alu"],
answer:"ALU stands for Arithmetic Logic Unit. It performs arithmetic operations and logical comparisons."
},
{
keys:["ram"],
answer:"RAM stands for Random Access Memory. It is volatile primary memory, meaning its contents are generally lost when power is switched off."
},
{
keys:["rom"],
answer:"ROM stands for Read Only Memory. It is non-volatile memory used to store data or instructions that must be retained without power."
},
{
keys:["cache memory"],
answer:"Cache memory is small, high-speed memory that stores frequently used data and instructions to help the CPU access them faster."
},
{
keys:["operating system","os"],
answer:"An Operating System is system software that manages hardware, memory, files, processes and user interaction. Examples: Windows, Linux, Android and macOS."
},
{
keys:["compiler"],
answer:"A compiler translates source code into another form, commonly machine code or intermediate code, so a program can be executed."
},
{
keys:["interpreter"],
answer:"An interpreter executes or translates program instructions at runtime, often one statement or unit at a time."
},
{
keys:["algorithm"],
answer:"An algorithm is a finite, step-by-step procedure for solving a problem or performing a task."
},
{
keys:["flowchart"],
answer:"A flowchart is a diagram that represents the steps of an algorithm using symbols. Oval represents Start/End, rectangle represents Process, diamond represents Decision."
},
{
keys:["html"],
answer:"HTML stands for HyperText Markup Language. It defines the structure of web pages using elements such as headings, paragraphs, links, images and forms."
},
{
keys:["css"],
answer:"CSS stands for Cascading Style Sheets. It controls the appearance and layout of web pages, including colours, fonts, spacing and responsive design."
},
{
keys:["javascript","java script","js"],
answer:"JavaScript is a programming language used to add interactivity and dynamic behaviour to websites. It also runs on servers through environments such as Node.js."
},
{
keys:["difference between java and javascript","java vs javascript"],
answer:"Java and JavaScript are different languages. Java is commonly used for backend, Android and enterprise applications. JavaScript is widely used for web frontend and backend development."
},
{
keys:["c language"],
answer:"C is a procedural, general-purpose programming language. It is widely used in system programming, embedded systems and learning programming fundamentals."
},
{
keys:["cpp","c++","c plus plus"],
answer:"C++ is a general-purpose programming language that supports procedural, object-oriented and generic programming. It is commonly used in DSA, games and performance-focused software."
},
{
keys:["java programming","java language"],
answer:"Java is a high-level, class-based programming language. It is widely used for backend systems, enterprise software and Android development."
},
{
keys:["python programming","python language"],
answer:"Python is a high-level, general-purpose programming language known for readable syntax. It is used in automation, data science, AI, web development and scripting."
},
{
keys:["oops","object oriented programming","oop"],
answer:"Object-Oriented Programming is a programming approach based on objects and classes. Four major concepts are Encapsulation, Inheritance, Polymorphism and Abstraction."
},
{
keys:["class","object in programming"],
answer:"A class is a blueprint that defines data and behaviour. An object is an instance of a class."
},
{
keys:["inheritance"],
answer:"Inheritance allows one class to acquire properties and methods of another class. It supports code reuse and class hierarchies."
},
{
keys:["polymorphism"],
answer:"Polymorphism means one interface or name can represent different behaviours. Common examples include method overloading and method overriding."
},
{
keys:["encapsulation"],
answer:"Encapsulation combines data and methods into a single unit and controls access to internal details."
},
{
keys:["abstraction"],
answer:"Abstraction hides unnecessary implementation details and exposes only essential features."
},
{
keys:["array","arrays"],
answer:"An array stores multiple elements of the same data type in a sequence, usually using contiguous memory locations. Elements are accessed using indexes."
},
{
keys:["linked list"],
answer:"A linked list is a linear data structure made of nodes. Each node stores data and a reference or pointer to another node."
},
{
keys:["stack","lifo"],
answer:"A stack is a linear data structure that follows LIFO: Last In, First Out. Main operations are push, pop and peek."
},
{
keys:["queue","fifo"],
answer:"A queue is a linear data structure that follows FIFO: First In, First Out. Main operations are enqueue and dequeue."
},
{
keys:["tree data structure","binary tree"],
answer:"A tree is a hierarchical data structure made of nodes connected by edges. A binary tree is a tree in which each node has at most two children."
},
{
keys:["binary search tree","bst"],
answer:"A Binary Search Tree is a binary tree where values in the left subtree are smaller and values in the right subtree are larger than the node, according to the chosen ordering rule."
},
{
keys:["heap data structure"],
answer:"A heap is a complete binary tree that follows the heap property. In a max heap, each parent is greater than or equal to its children; in a min heap, each parent is smaller than or equal to its children."
},
{
keys:["graph data structure"],
answer:"A graph consists of vertices (nodes) and edges connecting them. Graphs may be directed, undirected, weighted or unweighted."
},
{
keys:["dsa","data structures and algorithms"],
answer:"DSA stands for Data Structures and Algorithms. It helps organise data and solve problems efficiently. It is important for coding interviews and software development."
},
{
keys:["time complexity","big o"],
answer:"Time complexity describes how an algorithm's running time grows as input size increases. Common examples: O(1), O(log n), O(n), O(n log n), O(n²)."
},
{
keys:["binary search"],
answer:"Binary Search finds an element in a sorted collection by repeatedly dividing the search interval in half. Its time complexity is O(log n)."
},
{
keys:["linear search"],
answer:"Linear Search checks elements one by one until the target is found or the collection ends. Its worst-case time complexity is O(n)."
},
{
keys:["database","dbms"],
answer:"DBMS stands for Database Management System. It is software used to create, store, manage and retrieve data. Examples include MySQL, PostgreSQL and Oracle Database."
},
{
keys:["sql"],
answer:"SQL stands for Structured Query Language. It is used to manage and query relational databases. Common commands include SELECT, INSERT, UPDATE and DELETE."
},
{
keys:["network","computer network"],
answer:"A computer network is a group of connected devices that communicate and share resources. Examples include LAN, MAN and WAN."
},
{
keys:["internet"],
answer:"The Internet is a global network of interconnected computer networks that communicate using standard protocols such as TCP/IP."
},
{
keys:["ip address"],
answer:"An IP address is a numerical identifier assigned to a device or network interface for communication over an IP network. IPv4 and IPv6 are two versions."
},
{
keys:["artificial intelligence","ai"],
answer:"Artificial Intelligence is a field of computer science focused on systems that perform tasks requiring capabilities such as learning, reasoning, language understanding and pattern recognition."
},
{
keys:["machine learning","ml"],
answer:"Machine Learning is a branch of AI in which systems learn patterns from data to make predictions or decisions."
},
{
keys:["cyber security","cybersecurity"],
answer:"Cybersecurity protects computers, networks, accounts and data from unauthorised access, attacks and damage. Use strong passwords, updates and multi-factor authentication."
},
{
keys:["git","github"],
answer:"Git is a version control system used to track code changes. GitHub is an online platform for hosting Git repositories and collaborating on software projects."
},
{
keys:["node js","nodejs"],
answer:"Node.js is a JavaScript runtime that allows JavaScript to run outside the browser, commonly for building server-side applications."
},
{
keys:["npm"],
answer:"NPM is the package manager commonly used with Node.js. It helps install, manage and share JavaScript packages."
},

{
keys:["capital of india","india capital","bharat ki rajdhani"],
answer:"The capital of India is New Delhi."
},
{
keys:["capital of bihar","bihar capital","bihar ki rajdhani"],
answer:"The capital of Bihar is Patna."
},
{
keys:["prime minister of india","pm of india"],
answer:"India's Prime Minister is a current-affairs fact that can change. Please verify the latest information from an official government source."
},
{
keys:["president of india"],
answer:"The President of India is a current-affairs fact that can change. Please verify the latest information from the official President of India website."
},
{
keys:["independence day","15 august"],
answer:"India celebrates Independence Day on 15 August every year. India became independent from British rule in 1947."
},
{
keys:["republic day","26 january"],
answer:"India celebrates Republic Day on 26 January every year. The Constitution of India came into effect on 26 January 1950."
},
{
keys:["constitution of india","indian constitution"],
answer:"The Constitution of India is the supreme law of India. It came into effect on 26 January 1950 and establishes the framework of government and citizens' rights and duties."
},
{
keys:["mahatma gandhi","gandhi ji"],
answer:"Mahatma Gandhi was a major leader of India's freedom movement. He is widely associated with non-violent resistance and the principle of Satyagraha."
},
{
keys:["how many continents"],
answer:"There are commonly recognised seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
},
{
keys:["how many oceans"],
answer:"There are five commonly recognised oceans: Pacific, Atlantic, Indian, Southern and Arctic."
},
{
keys:["united nations","un","uno"],
answer:"The United Nations is an international organisation founded in 1945 to promote international cooperation, peace, security and development."
},
{
keys:["democracy","loktantra"],
answer:"Democracy is a form of government in which people have the power to choose their representatives and participate in public decision-making."
},

{
keys:["sex education","sexual education"],
answer:"Sex education provides age-appropriate, factual information about puberty, reproductive health, consent, personal boundaries, hygiene, relationships and safety. You can ask questions without embarrassment."
},
{
keys:["puberty","kishoravastha"],
answer:"Puberty is the stage when a child's body gradually develops into an adult body. Changes may include growth, body hair, skin changes, voice changes and reproductive development. The timing differs for everyone."
},
{
keys:["periods","menstruation","mahavari","monthly period"],
answer:"Menstruation is a normal process in which the uterus sheds its lining and blood leaves the body through the vagina. Periods are a normal part of the menstrual cycle. Cycle length and flow can vary."
},
{
keys:["period hygiene","menstrual hygiene"],
answer:"For menstrual hygiene, use clean menstrual products, change them regularly according to product instructions and flow, wash hands before and after changing, and clean the external genital area gently. Seek medical advice for severe pain or unusually heavy bleeding."
},
{
keys:["menstrual cycle","period cycle"],
answer:"The menstrual cycle is counted from the first day of one period to the first day of the next. It involves hormonal changes, ovulation and preparation of the uterus. Cycle length varies from person to person."
},
{
keys:["reproductive system","prajanan tantra"],
answer:"The reproductive system includes organs involved in reproduction. The female reproductive system includes ovaries, fallopian tubes, uterus and vagina. The male reproductive system includes testes, sperm ducts, prostate and penis."
},
{
keys:["pregnancy","garbhavastha"],
answer:"Pregnancy usually begins when a sperm fertilises an egg and the resulting embryo implants in the uterus. Pregnancy involves many changes and should be supported by qualified healthcare professionals."
},
{
keys:["contraception","birth control"],
answer:"Contraception refers to methods used to reduce the chance of pregnancy. Options include condoms, hormonal methods and intrauterine devices. A qualified healthcare professional can explain which options are suitable."
},
{
keys:["condom","condoms"],
answer:"Condoms are barrier contraceptives that help reduce the risk of pregnancy and many sexually transmitted infections when used correctly. They do not eliminate every risk."
},
{
keys:["sti","std","sexually transmitted infection"],
answer:"STIs are infections that can spread through sexual contact. Some STIs may have no obvious symptoms. Testing, prevention, vaccination where available and medical care are important."
},
{
keys:["consent","sahmati"],
answer:"Consent means freely agreeing to something. It must be clear, voluntary, informed and ongoing. Anyone can change their mind. Pressure, threats or force are not consent."
},
{
keys:["good touch bad touch","safe touch","unsafe touch"],
answer:"A safe touch respects your comfort and boundaries. An unsafe touch makes you uncomfortable, involves private areas in an inappropriate way or ignores your refusal. If something worries you, move to a safe place and tell a trusted adult."
},
{
keys:["personal boundaries","boundaries"],
answer:"Personal boundaries are limits that help protect your comfort, privacy and safety. You have the right to say no, ask someone to stop and seek help if a boundary is ignored."
},
{
keys:["hiv","aids"],
answer:"HIV is a virus that affects the immune system. AIDS is the most advanced stage of untreated HIV infection. HIV is not spread through ordinary contact such as hugging, sharing food or sitting together. Effective treatment is available."
},
{
keys:["masturbation"],
answer:"Masturbation means touching one's own body for personal sexual feelings. Questions about puberty and body changes are normal. Respect privacy, personal boundaries and hygiene. If something causes pain or worry, speak with a trusted healthcare professional."
},
{
keys:["wet dreams","nightfall"],
answer:"Wet dreams are involuntary ejaculations during sleep and can happen during puberty. They are generally a normal body change and do not mean that something is wrong."
},
{
keys:["emergency contraception"],
answer:"Emergency contraception can reduce the chance of pregnancy after unprotected sex or contraceptive failure. Some methods are time-sensitive. Speak promptly with a qualified healthcare professional or pharmacist for accurate, age-appropriate guidance."
},
{
keys:["sexual orientation"],
answer:"Sexual orientation describes patterns of romantic, emotional or sexual attraction. People may describe themselves in different ways. Everyone deserves dignity, privacy and respect."
},
{
keys:["gender identity"],
answer:"Gender identity is a person's internal sense of their gender. It is different from physical sex characteristics and should be discussed respectfully."
},
{
keys:["breast development","breast changes"],
answer:"Breast development is a normal part of puberty. It may begin at different ages and one side may develop earlier than the other. If there is persistent pain, a concerning lump or unusual discharge, seek medical advice."
},

{
keys:["study tips","how to study","padhai kaise kare"],
answer:"Effective study tips: make a realistic timetable, understand concepts before memorising, practise questions, revise regularly, take short breaks and get enough sleep."
},
{
keys:["time management","time manage"],
answer:"For time management, list your tasks, prioritise important work, divide large tasks into smaller steps, set realistic time limits and review your progress daily."
},
{
keys:["concentration","focus","dhyan kaise lagaye"],
answer:"To improve concentration, keep your phone away during study sessions, choose one task at a time, use short focused study blocks, take breaks and sleep properly."
},
{
keys:["motivation","motivated","demotivate"],
answer:"Motivation can change from day to day. Focus on small consistent actions instead of waiting for motivation. A little progress every day adds up."
},
{
keys:["interview tips","job interview"],
answer:"For interviews, understand the role, practise introducing yourself, prepare examples of your work, communicate clearly and ask relevant questions. Be honest about your skills."
},
{
keys:["resume","cv"],
answer:"A resume is a short document describing your education, skills, projects, experience and achievements. Keep it clear, accurate and relevant to the role."
},
{
keys:["friendship","dosti"],
answer:"Healthy friendship includes trust, respect, honesty, support and boundaries. A good friend respects your choices and does not pressure you."
},
{
keys:["confidence","self confidence"],
answer:"Confidence grows through practice, preparation and learning from mistakes. Set small goals, recognise your progress and avoid comparing your journey with others."
},
{
keys:["stress","tension","pressure"],
answer:"Stress can happen to anyone. Try breaking tasks into smaller steps, taking a short break, talking to someone you trust and maintaining a healthy routine. If stress feels overwhelming, seek support from a trusted adult or professional."
},
{
keys:["sleep","neend"],
answer:"Sleep supports memory, learning, mood and physical health. Keep a regular sleep schedule and reduce screen use close to bedtime."
},
{
keys:["career","career guidance"],
answer:"Career choices depend on your interests, strengths and goals. Explore different fields, learn practical skills, build projects and speak with teachers or professionals before making decisions."
},
{
keys:["software engineer","software developer"],
answer:"A software engineer designs, develops, tests and maintains software. The work may include coding, debugging, reviewing code, working with teams and solving technical problems."
},
{
keys:["bca","bachelor of computer applications"],
answer:"BCA stands for Bachelor of Computer Applications. It is an undergraduate degree focused on computer applications, programming, databases, networks and software development."
},
{
keys:["mca","master of computer applications"],
answer:"MCA stands for Master of Computer Applications. It is a postgraduate degree focused on advanced computing, software development and related areas."
},
{
keys:["nimcet"],
answer:"NIMCET is an entrance examination for admission to MCA programmes at participating NITs. Preparation generally includes Mathematics, Analytical Ability, Computer Awareness and English. Always check the current official brochure for the latest pattern."
},
{
keys:["project ideas","computer project"],
answer:"Beginner project ideas: Calculator, To-Do List, Quiz App, Student Management System, Employee Salary System, Weather App, Personal Portfolio and Chatbot."
},
{
keys:["how to learn coding","coding kaise sikhe"],
answer:"Start with one programming language, learn variables, conditions, loops, functions and arrays, then practise small problems. Build projects and learn DSA step by step."
},
{
keys:["what is frontend","frontend development"],
answer:"Frontend development focuses on the part of a website or application users interact with. Common technologies include HTML, CSS and JavaScript."
},
{
keys:["what is backend","backend development"],
answer:"Backend development handles server-side logic, databases, authentication and APIs. Common technologies include Node.js, Java, Python, PHP and databases."
}
];

function normalize(text) {
    return text
        .toLowerCase()
        .replace(/[’']/g, "")
        .replace(/[^a-z0-9\u0900-\u097f\s+\-*/().]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function findAnswer(message) {
    const text = normalize(message);
    let bestAnswer = "";
    let bestScore = 0;

    for (const item of knowledge) {
        for (const key of item.keys) {
            const keyword = normalize(key);

            if (text === keyword) {
                return item.answer;
            }

            if (text.includes(keyword)) {
                const score = keyword.length + 10;

                if (score > bestScore) {
                    bestScore = score;
                    bestAnswer = item.answer;
                }
            } else {
                const words = keyword.split(" ");
                const matched = words.filter(word => word.length > 2 && text.includes(word)).length;

                if (matched === words.length && words.length > 1) {
                    const score = matched * 5 + keyword.length;

                    if (score > bestScore) {
                        bestScore = score;
                        bestAnswer = item.answer;
                    }
                }
            }
        }
    }

    return bestAnswer;
}

function calculate(message) {
    const text = normalize(message);

    const match = text.match(/(?:calculate|solve|what is|kitna|jodo|plus|add)\s+(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)/);

    if (!match) {
        return null;
    }

    const a = Number(match[1]);
    const operator = match[2];
    const b = Number(match[3]);

    if (operator === "/" && b === 0) {
        return "Zero se divide nahi kar sakte.";
    }

    let result;

    if (operator === "+") result = a + b;
    if (operator === "-") result = a - b;
    if (operator === "*") result = a * b;
    if (operator === "/") result = a / b;

    return "Answer: " + result;
}

function botReply(message) {
    const text = normalize(message);

    const calculation = calculate(text);

    if (calculation !== null) {
        return calculation;
    }

    if (text.includes("mera naam") || text.includes("my name is")) {
        const match = message.match(/(?:mera naam|my name is)\s+(.+)/i);

        if (match) {
            userName = match[1].trim();
            localStorage.setItem("chatUserName", userName);
            return "Nice to meet you, " + userName + "! 😊";
        }
    }

    if (text.includes("who am i") || text.includes("main kaun hoon")) {
        return "Tum " + userName + " ho! 😊";
    }

    const answer = findAnswer(message);

    if (answer) {
        return answer;
    }

    if (text.includes("how old are you") || text.includes("tumhari age")) {
        return "Main ek AI chatbot hoon, isliye meri human age nahi hoti.";
    }

    if (text.includes("i am sad") || text.includes("dukhi") || text.includes("sad hoon")) {
        return "Mujhe afsos hai ki tum aisa feel kar rahe ho. Agar tum comfortable ho, bata sakte ho kya hua. Kisi trusted person se baat karna bhi helpful ho sakta hai.";
    }

    if (text.includes("i am happy") || text.includes("khush hoon")) {
        return "That's wonderful! 😊 Kya achhi baat hui aaj?";
    }

    if (text.includes("i love you") || text.includes("love you")) {
        return "Thank you! 😊 Main AI hoon, lekin main friendly tareeke se tumhari help kar sakta hoon.";
    }

    if (text.includes("joke") || text.includes("jokes") || text.includes("chutkula")) {
        return "Teacher: Homework kahan hai? Student: Sir, homework ghar par hai, main toh school aa gaya! 😄";
    }

    if (text.includes("weather") || text.includes("mausam")) {
        return "Mere paas live weather information nahi hai. Current weather ke liye weather app check karo.";
    }

    if (text.includes("sorry") || text.includes("maaf")) {
        return "It's okay! Koi baat nahi. 😊";
    }

    return "Main is question ka exact answer apne offline knowledge mein nahi dhoondh paaya. Thoda alag tarike se ya specific words mein poochho. Main Hindi, Hinglish aur English questions samajhne ki koshish karunga.";
}

function addMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = sender === "user" ? "message user-message" : "message bot-message";
    messageDiv.textContent = message;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function saveHistory() {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
}

function loadHistory() {
    chatBox.innerHTML = "";

    if (chatHistory.length === 0) {
        const greeting = "Hello " + userName + "! 😊 Main tumhara chatbot hoon. Aaj kya poochna chahte ho?";
        chatHistory.push({ message: greeting, sender: "bot" });
        saveHistory();
    }

    chatHistory.forEach(item => {
        addMessage(item.message, item.sender);
    });
}

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");
    chatHistory.push({ message: message, sender: "user" });
    saveHistory();

    userInput.value = "";

    const reply = botReply(message);

    setTimeout(() => {
        addMessage(reply, "bot");
        chatHistory.push({ message: reply, sender: "bot" });
        saveHistory();
    }, 300);
}

function newChat() {
    chatHistory = [];
    localStorage.removeItem("chatHistory");
    loadHistory();
}

function clearChat() {
    chatHistory = [];
    localStorage.removeItem("chatHistory");
    loadHistory();
}

function changeUserName() {
    const name = prompt("Enter your name:");

    if (name && name.trim() !== "") {
        userName = name.trim();
        localStorage.setItem("chatUserName", userName);
        addMessage("Nice to meet you, " + userName + "! 😊", "bot");
        chatHistory.push({
            message: "Nice to meet you, " + userName + "! 😊",
            sender: "bot"
        });
        saveHistory();
    }
}

function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice input is not supported in this browser. Please try Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {
        userInput.value = event.results[0][0].transcript;
        sendMessage();
    };

    recognition.onerror = function() {
        alert("Voice input could not be completed. Please try again.");
    };

    recognition.start();
}

function sendQuickPrompt(message) {
    userInput.value = message;
    sendMessage();
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem(
        "chatTheme",
        document.body.classList.contains("dark-theme") ? "dark" : "light"
    );
}

if (localStorage.getItem("chatTheme") === "dark") {
    document.body.classList.add("dark-theme");
}

if (sendBtn) {
    sendBtn.addEventListener("click", sendMessage);
}

if (userInput) {
    userInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });
}

chatHistory = JSON.parse(localStorage.getItem("chatHistory") || "[]");
loadHistory();
