// Categories:
// Programming Languages, Tools, Libraries, Databases, Web Dev, Principles, Python, Cloud, Languages
// PLn, Tls, Lib, DBs, Web, Prn, Pyt, Cld, Lng

const baseUrl = "https://cdn.worldvectorlogo.com/logos/";
const imgPath = "assets/img/skills/";

window.skills = [

    // Python
    { "show": 1,  "name": "Python",          "skill": 200,  "value": 99,  "cat": ["Pyt", "Tls", "PLn"],  "icon": imgPath+"python.svg",    "desc": "Yes, 200% because it's the foundation for most of my other skills, but also part of my daily life. I use it to connect to APIs to satisfy random curiosities, explore its libraries, parse data, and automate tasks. It's a skill that extends beyond my job." },
    { "show": 1,  "name": "Flask",           "skill":  95,  "value": 90,  "cat": ["Lib", "Pyt", "Web"],  "icon": imgPath+"flask.svg"      },
    { "show": 1,  "name": "Fast API",        "skill":  75,  "value": 70,  "cat": ["Lib", "Pyt", "Web"],  "icon": imgPath+"fastapi.svg"    },
    { "show": 1,  "name": "ML Libraries",    "skill":  50,  "value": 60,  "cat": ["Lib", "Pyt"],  "icon": imgPath+"tensorflow.svg"        },
    { "show": 0,  "name": "Scikit Learn",    "skill":  50,  "value": 55,  "cat": ["Lib", "Pyt"],  "icon": imgPath+"scikitlearn.svg"       },
    { "show": 0,  "name": "Pandas",          "skill": 100,  "value": 40,  "cat": ["Lib", "Pyt"],  "icon": baseUrl+"pandas.svg"            },
    { "show": 0,  "name": "Matplotlib",      "skill":  60,  "value": 40,  "cat": ["Lib", "Pyt"],  "icon": baseUrl+"matplotlib-1.svg"      },
    { "show": 0,  "name": "Tensorflow",      "skill":  50,  "value": 40,  "cat": ["Lib", "Pyt"],  "icon": imgPath+"tensorflow.svg"        },
    // Principles
    { "show": 0,  "name": "Automation",      "skill": 100,  "value":  0,  "cat": ["Pyt", "Prn"],  "icon": "https://www.svgrepo.com/show/371054/automation.svg",  "desc": "Automation is one of my main strengths, applied across scripting, data pipelines, and workflow optimization using Python, Power Automate, and custom tools." },
    { "show": 0,  "name": "CI / CD",         "skill": 100,  "value":  0,  "cat": ["Prn"],         "icon": "https://www.svgrepo.com/show/372275/ci-cd.svg",       "desc": "Experience with continuous integration and deployment pipelines. Tools like Git & Azure DevOps." },
    { "show": 0,  "name": "Documentation",   "skill": 100,  "value":  0,  "cat": ["Prn"],         "icon": "https://www.svgrepo.com/show/217122/docs.svg",        "desc": "Skilled at creating clear, concise, and formatted documentation for code, APIs, and workflows." },
    { "show": 0,  "name": "Self Management", "skill": 100,  "value":  0,  "cat": ["Prn"],         "icon": "https://www.svgrepo.com/show/105517/user-icon.svg",   "desc": "Strong self management skills, including time management, prioritization, and independent learning." },
    // WEB
    { "show": 0,  "name": "HTML",            "skill": 100,  "value": 65,  "cat": ["Web", "PLn"],  "icon": baseUrl+"html-1.svg"            },
    { "show": 0,  "name": "Laravel",         "skill":  90,  "value": 65,  "cat": ["Web", "Lib"],  "icon": baseUrl+"laravel-2.svg"         },
    { "show": 0,  "name": "WordPress",       "skill":  65,  "value": 50,  "cat": ["Web", "Tls"],  "icon": baseUrl+"wordpress-icon-1.svg"  },
    { "show": 0,  "name": "CSS",             "skill":  70,  "value":  0,  "cat": ["Web", "PLn"],  "icon": baseUrl+"css-3.svg"             },
    { "show": 0,  "name": "React",           "skill":  70,  "value": 55,  "cat": ["Web", "Lib"],  "icon": baseUrl+"react-2.svg"           },
    { "show": 0,  "name": "VueJS",           "skill":  90,  "value": 55,  "cat": ["Web", "Lib"],  "icon": baseUrl+"vue-9.svg"             },
    { "show": 0,  "name": "Angular",         "skill":  60,  "value": 55,  "cat": ["Web", "Lib"],  "icon": baseUrl+"angular-icon-1.svg"    },
    { "show": 0,  "name": "Flutter",         "skill":  70,  "value": 55,  "cat": ["Web", "Lib"],  "icon": baseUrl+"flutter.svg"           },
    { "show": 0,  "name": "Bootstrap",       "skill":  70,  "value":  0,  "cat": ["Web", "Lib"],  "icon": baseUrl+"bootstrap-5-1.svg"     },
    { "show": 0,  "name": "JavaScript",      "skill":  70,  "value":  0,  "cat": ["Web", "PLn"],  "icon": baseUrl+"javascript-1.svg"      },
    // Databases
    { "show": 1,  "name": "Azure",           "skill":  75,  "value": 95,  "cat": ["Tls", "Cld"],  "icon": imgPath+"azure.svg"             },
    { "show": 1,  "name": "SQL",             "skill": 100,  "value": 90,  "cat": ["PLn", "DBs"],  "icon": imgPath+"sql.svg"               },
    { "show": 0,  "name": "SQLite",          "skill": 100,  "value":  0,  "cat": ["DBs"],         "icon": baseUrl+"sqlite-1.svg"          },
    { "show": 0,  "name": "MongoDB",         "skill":  90,  "value": 40,  "cat": ["DBs"],         "icon": imgPath+"mongodb.svg"           },
    { "show": 0,  "name": "Firebase",        "skill":  50,  "value": 35,  "cat": ["DBs", "Cld"],  "icon": imgPath+"firebase.svg"          },
    { "show": 0,  "name": "IBM DB2",         "skill":  60,  "value": 30,  "cat": ["DBs"],         "icon": baseUrl+"ibm.svg"           },
    // Games
    { "show": 0,  "name": "Unity",           "skill": 100,  "value": 45,  "cat": ["Tls"],         "icon": baseUrl+"unity-69.svg"          },
    { "show": 0,  "name": "Maya",            "skill":  50,  "value": 50,  "cat": ["Tls"],         "icon": baseUrl+"maya-2017.svg"         },
    { "show": 0,  "name": "Blender",         "skill":  40,  "value": 50,  "cat": ["Tls"],         "icon": baseUrl+"blender-2.svg"         },
    { "show": 0,  "name": "Unreal Engine",   "skill":  50,  "value": 20,  "cat": ["Tls"],         "icon": baseUrl+"unreal-1.svg"          },
    { "show": 0,  "name": "Android Studio",  "skill":  70,  "value": 10,  "cat": ["Tls"],         "icon": baseUrl+"android-4.svg"         },
    { "show": 0,  "name": "Swift",           "skill":  60,  "value":  5,  "cat": ["PLn"],         "icon": baseUrl+"swift-15.svg"          },
    { "show": 0,  "name": "QT Creator",      "skill":  50,  "value":  1,  "cat": ["Tls"],         "icon": baseUrl+"qt-1.svg"              },
    // Tools
    { "show": 1,  "name": "Power Automate",  "skill":  75,  "value": 80,  "cat": ["Tls"],         "icon": imgPath+"pautomate.svg"         },
    { "show": 1,  "name": "Power BI",        "skill":  70,  "value": 75,  "cat": ["Tls"],         "icon": imgPath+"powerbi.svg"           },
    { "show": 1,  "name": "Excel & CSV",     "skill": 100,  "value": 65,  "cat": ["Tls"],         "icon": imgPath+"excel.svg"             },
    { "show": 1,  "name": "Git",             "skill": 100,  "value": 85,  "cat": ["Tls"],         "icon": imgPath+"git.svg"               },
    { "show": 0,  "name": "Docker",          "skill":  50,  "value": 75,  "cat": ["Tls", "Cld"],  "icon": baseUrl+"docker.svg"            },
    { "show": 0,  "name": "Photoshop",       "skill":  75,  "value": 50,  "cat": ["Tls"],         "icon": baseUrl+"adobe-photoshop-2.svg" },
    { "show": 0,  "name": "Postman",         "skill": 100,  "value": 45,  "cat": ["Tls"],         "icon": imgPath+"postman.svg"           },
    { "show": 0,  "name": "Analytics",       "skill": 100,  "value": 40,  "cat": ["Tls"],         "icon": baseUrl+"google-analytics-4.svg"},
    // Programming Languages
    { "show": 1,  "name": "C# / C++",        "skill":  70,  "value": 75,  "cat": ["PLn"],         "icon": imgPath+"c.svg"                 },
    { "show": 0,  "name": "Processing",      "skill": 100,  "value":  1,  "cat": ["PLn"],         "icon": baseUrl+"processing-1.svg"      },
    // Languages
    { "show": 0, "name": "English",          "skill": 100,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/0/0b/English_language.svg"  },
    { "show": 0, "name": "Spanish",          "skill": 100,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg"     },
    { "show": 0, "name": "Catalan",          "skill": 100,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Catalonia.svg" },
    { "show": 0, "name": "French",           "skill":  60,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg"    },
    { "show": 0, "name": "German",           "skill":  40,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg"   },
    { "show": 0, "name": "Japanese",         "skill":  30,  "value":  0,  "cat": ["Lng"],         "icon": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Japan.svg"     },
];
