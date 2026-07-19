/* CellCollege course data - all 160 courses */

const FIELD_DEFS = [
  { id: "chem",  name: "Chemical Engineering",   prefix: "CHE", color: "#3FA772", tagline: "Reactions, processes, materials" },
  { id: "civil", name: "Civil Engineering",      prefix: "CIV", color: "#C97D3C", tagline: "Structures, infrastructure, land" },
  { id: "elec",  name: "Electrical Engineering", prefix: "EEE", color: "#D9B23A", tagline: "Circuits, power, signals" },
  { id: "mech",  name: "Mechanical Engineering", prefix: "MEC", color: "#7C93AC", tagline: "Machines, motion, energy" },
  { id: "comp",  name: "Computer Engineering",   prefix: "CSE", color: "#9B6FCE", tagline: "Hardware, software, systems" },
];

const LEVEL_NAMES = ["Foundations", "Applied", "Advanced", "Professional"];
const LEVEL_DESC = [
  "Core math, science and engineering fundamentals",
  "Discipline-specific tools and analysis methods",
  "Specialized design and systems-level work",
  "Capstone-level practice and professional readiness",
];

/* Target depth for every course (medium depth, per plan) */
const TARGET_LECTURES = 20;
const TARGET_QUESTIONS = 40;

const COURSES = {
  chem: [
    ["Intro to Chemical Engineering", "General Chemistry for Engineers", "Engineering Mathematics I", "Material and Energy Balances", "Physics for Engineers", "Engineering Statics", "Technical Communication", "Intro to Programming for Engineers"],
    ["Fluid Mechanics", "Thermodynamics I", "Organic Chemistry", "Heat Transfer", "Mass Transfer Operations", "Chemical Reaction Engineering I", "Process Instrumentation", "Engineering Statistics"],
    ["Chemical Reaction Engineering II", "Separation Processes", "Process Dynamics and Control", "Thermodynamics II", "Transport Phenomena", "Process Safety Engineering", "Polymer Engineering", "Biochemical Engineering"],
    ["Plant Design and Economics", "Process Simulation and Optimization", "Petrochemical Engineering", "Environmental Engineering for Chemical Processes", "Nanomaterials Engineering", "Sustainable Process Design", "Capstone Design Project", "Professional Practice and Ethics"],
  ],
  civil: [
    ["Intro to Civil Engineering", "Engineering Mechanics: Statics", "Engineering Mathematics I", "Surveying Fundamentals", "Construction Materials", "Technical Drawing and CAD", "Physics for Engineers", "Engineering Graphics"],
    ["Structural Analysis I", "Fluid Mechanics", "Soil Mechanics", "Engineering Mechanics: Dynamics", "Strength of Materials", "Hydrology and Hydraulics", "Construction Management I", "Engineering Statistics"],
    ["Structural Analysis II", "Reinforced Concrete Design", "Steel Structure Design", "Geotechnical Engineering", "Transportation Engineering", "Water Resources Engineering", "Foundation Engineering", "Environmental Engineering"],
    ["Earthquake Engineering", "Bridge Engineering", "Urban Infrastructure Planning", "Construction Management II", "Sustainable Construction", "Advanced Structural Design", "Capstone Design Project", "Professional Practice and Ethics"],
  ],
  elec: [
    ["Intro to Electrical Engineering", "Circuit Analysis I", "Engineering Mathematics I", "Digital Logic Design", "Physics for Engineers", "Programming Fundamentals", "Engineering Graphics", "Electrical Safety and Measurement"],
    ["Circuit Analysis II", "Electronics I", "Signals and Systems", "Electromagnetic Fields", "Microprocessor Systems", "Engineering Statistics", "Electrical Machines I", "Control Systems I"],
    ["Electronics II", "Power Systems Analysis", "Communication Systems", "Digital Signal Processing", "Control Systems II", "Electrical Machines II", "Embedded Systems Design", "Renewable Energy Systems"],
    ["Power Electronics", "VLSI Design", "Wireless Communication Systems", "Smart Grid Technology", "Robotics and Automation", "Advanced Control Systems", "Capstone Design Project", "Professional Practice and Ethics"],
  ],
  mech: [
    ["Intro to Mechanical Engineering", "Engineering Mechanics: Statics", "Engineering Mathematics I", "Engineering Graphics and CAD", "Material Science", "Physics for Engineers", "Manufacturing Processes I", "Programming for Engineers"],
    ["Engineering Mechanics: Dynamics", "Strength of Materials", "Thermodynamics I", "Fluid Mechanics", "Machine Design I", "Manufacturing Processes II", "Engineering Statistics", "Kinematics of Machines"],
    ["Heat Transfer", "Machine Design II", "Dynamics of Machinery", "Thermodynamics II", "Internal Combustion Engines", "Mechanical Vibrations", "CAD/CAM Systems", "Automatic Control Systems"],
    ["Robotics Engineering", "HVAC Systems Design", "Finite Element Analysis", "Mechatronics", "Advanced Manufacturing Technology", "Renewable Energy Systems", "Capstone Design Project", "Professional Practice and Ethics"],
  ],
  comp: [
    ["Intro to Computer Engineering", "Programming Fundamentals", "Engineering Mathematics I", "Digital Logic Design", "Discrete Mathematics", "Computer Architecture I", "Data Structures", "Engineering Graphics"],
    ["Object-Oriented Programming", "Computer Architecture II", "Algorithms", "Operating Systems", "Database Systems", "Circuit Analysis for Computer Engineers", "Engineering Statistics", "Software Engineering I"],
    ["Computer Networks", "Embedded Systems Design", "Web Development", "Artificial Intelligence", "Software Engineering II", "Compiler Design", "Computer Security", "Mobile Application Development"],
    ["Machine Learning", "Cloud Computing", "Distributed Systems", "Cybersecurity Engineering", "Internet of Things", "Advanced AI Systems", "Capstone Design Project", "Professional Practice and Ethics"],
  ],
};

function courseCode(prefix, levelIdx, courseIdx) {
  return `${prefix}-${levelIdx + 1}${String(courseIdx + 1).padStart(2, "0")}`;
}

function getField(id) { return FIELD_DEFS.find((f) => f.id === id); }
