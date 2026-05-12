import { useState, useRef, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ChevronDown, Star } from "lucide-react";
import QuickReferencePdfSheet from "@/components/QuickReferencePdfSheet";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  points: number;
  negativePoints: number;
}

export interface QuizResult {
  score: number;
  total: number;
  questions: QuizQuestion[];
  answers: (number | null)[];
}

interface ReferenceDoc {
  name: string;
  subtitle: string;
  pages: { title: string; content: string }[];
}

interface QuizInterfaceProps {
  title: string;
  onClose: () => void;
  onComplete: (result: QuizResult) => void;
  initialFinished?: boolean;
  cachedResult?: QuizResult;
  feedbackMandatory?: boolean;
}

// --- Reference documents per quiz topic ---
const safetyReferenceDocs: ReferenceDoc[] = [
  {
    name: "SOLAS Regulations",
    subtitle: "International Maritime Organization (IMO) Guidelines",
    pages: [
      { title: "SOLAS Overview", content: "CHAPTER 1: SOLAS REGULATIONS\n\nThe International Convention for the Safety of Life at Sea (SOLAS) is the most important international treaty concerning maritime safety. It specifies minimum standards for construction, equipment, and operation of ships.\n\nKey Requirements:\n• Regular lifeboat drills and maintenance schedules\n• Fire detection and suppression systems\n• Navigation and communication equipment standards\n• Crew certification requirements\n\nHistorical Background:\nSOLAS was first adopted in 1914 following the Titanic disaster. The convention has been updated numerous times, with the current version adopted in 1974 and regularly amended.\n\nApplication:\nThe convention applies to ships engaged in international voyages. Flag states are responsible for ensuring that ships under their flag comply with SOLAS requirements." },
      { title: "Construction Standards", content: "CHAPTER 2: CONSTRUCTION STANDARDS\n\nShip construction must meet rigorous safety standards to ensure structural integrity and passenger safety.\n\nStructural Requirements:\n• Hull integrity and watertight compartments\n• Stability requirements for various sea conditions\n• Fire-resistant materials in accommodation spaces\n• Emergency escape routes and signage\n\nSubdivision and Stability:\nShips must be subdivided by watertight bulkheads to limit flooding. The subdivision must ensure the ship remains afloat and stable after damage.\n\nFire Protection:\nStructural fire protection includes the use of non-combustible materials, fire-resistant divisions, and restrictions on the use of combustible materials." },
      { title: "Life-Saving Appliances", content: "CHAPTER 3: LIFE-SAVING APPLIANCES\n\nAll ships must carry adequate life-saving appliances appropriate to the type and size of the vessel.\n\nRequired Equipment:\n• Lifeboats with capacity for all persons on board\n• Life rafts as supplementary equipment\n• Life jackets for every person\n• Lifebuoys with self-igniting lights\n• Distress rockets and signals\n\nMaintenance Requirements:\n• Weekly inspections of life-saving appliances\n• Monthly testing of engines and equipment\n• Annual servicing by approved service stations\n• Proper stowage and accessibility" },
    ],
  },
  {
    name: "Emergency Stations",
    subtitle: "Emergency Response Procedures & Protocols",
    pages: [
      { title: "Emergency Procedures", content: "CHAPTER 1: EMERGENCY STATIONS\n\nEvery crew member must know their assigned emergency station and duties during various emergencies.\n\nMuster Stations:\n• Designated assembly points for all crew and passengers\n• Clearly marked with illuminated signs\n• Accessible within 3 minutes from any location\n\nEmergency Signals:\n• General alarm: seven short blasts followed by one long blast\n• Fire alarm: continuous ringing of ship's bell\n• Abandon ship: verbal order by the master\n\nDuties and Responsibilities:\nEach person on board must be assigned specific duties for emergency situations. These duties are listed on the muster list, which must be posted in conspicuous places." },
      { title: "Drill Requirements", content: "CHAPTER 2: DRILL REQUIREMENTS\n\nRegular drills are essential to ensure crew readiness for emergencies.\n\nDrill Schedule:\n• Abandon ship drills: monthly for crew\n• Fire drills: monthly for all crew members\n• Man overboard drills: as required by company policy\n\nDrill Components:\n• Mustering of crew at emergency stations\n• Operation of watertight doors and fire doors\n• Checking and donning of life jackets\n• Lowering of at least one lifeboat\n• Starting and operating lifeboat engine" },
    ],
  },
  {
    name: "Life Rafts & Lifeboats",
    subtitle: "Survival Craft Operations Manual",
    pages: [
      { title: "Lifeboat Operations", content: "CHAPTER 1: LIFEBOAT OPERATIONS\n\nLifeboats are the primary means of evacuation in an emergency at sea.\n\nTypes of Lifeboats:\n• Open lifeboats for cargo vessels\n• Totally enclosed lifeboats (TELB)\n• Free-fall lifeboats\n• Rescue boats\n\nLaunching Procedures:\n• Remove securing devices and gripes\n• Embark personnel\n• Lower lifeboat to water using davits\n• Release falls and maneuver away from ship\n\nEquipment Checklist:\n• Fresh water and food rations\n• First aid kit\n• Signaling equipment\n• Navigation equipment\n• Sea anchor and painter" },
    ],
  },
];

const fireReferenceDocs: ReferenceDoc[] = [
  {
    name: "Fire Fighting",
    subtitle: "Maritime Fire Safety Guidelines",
    pages: [
      { title: "Fire Triangle", content: "CHAPTER 1: FIRE TRIANGLE\n\nFire requires three elements: heat, fuel, and oxygen. Remove any one element to extinguish the fire.\n\nHeat Sources on Ships:\n• Engine room machinery\n• Electrical equipment\n• Galley equipment\n• Welding and cutting operations\n\nFuel Sources:\n• Fuel oil and lubricants\n• Cargo (especially dangerous goods)\n• Paint and chemicals\n• Accommodation furnishings\n\nOxygen Control:\n• Ventilation systems can feed fires\n• Closing ventilation can help contain fires\n• CO2 systems displace oxygen in enclosed spaces" },
      { title: "Fire Classes", content: "CHAPTER 2: FIRE CLASSIFICATIONS\n\nFires are classified based on the type of fuel involved.\n\nClass A - Ordinary Combustibles:\n• Wood, paper, textiles\n• Use water or foam extinguishers\n\nClass B - Flammable Liquids:\n• Fuel oil, gasoline, solvents\n• Use foam, CO2, or dry powder\n\nClass C - Electrical Fires:\n• Energized electrical equipment\n• Use CO2 or dry powder (never water)\n\nClass D - Metal Fires:\n• Magnesium, titanium, sodium\n• Use special dry powder agents" },
    ],
  },
  {
    name: "Navigation Safety (COLREGS)",
    subtitle: "Collision Regulations at Sea",
    pages: [
      { title: "COLREGS Overview", content: "CHAPTER 1: COLREGS OVERVIEW\n\nThe International Regulations for Preventing Collisions at Sea (COLREGs) govern the conduct of vessels in all conditions of visibility.\n\nGeneral Rules:\n• Every vessel shall maintain a proper lookout\n• Safe speed must be maintained at all times\n• Risk of collision must be assessed using all available means\n\nSteering and Sailing Rules:\n• Head-on situation: both vessels alter course to starboard\n• Crossing situation: vessel with other on starboard side gives way\n• Overtaking: overtaking vessel keeps clear" },
    ],
  },
];

const navigationReferenceDocs: ReferenceDoc[] = [
  {
    name: "ECDIS Operations",
    subtitle: "Electronic Chart Display Reference",
    pages: [
      { title: "ECDIS Basics", content: "CHAPTER 1: ECDIS FUNDAMENTALS\n\nThe Electronic Chart Display and Information System (ECDIS) is a computer-based navigation system that complies with IMO regulations.\n\nKey Features:\n• Real-time position display on electronic charts\n• Route planning and monitoring capabilities\n• Integration with radar and AIS\n• Automatic alarm and warning systems\n\nChart Data:\n• ENC (Electronic Navigational Charts) - vector format\n• RNC (Raster Navigational Charts) - scanned paper charts\n• ENCs are the only charts that meet SOLAS requirements\n\nDisplay Settings:\n• Base display: minimum information for navigation\n• Standard display: recommended for normal use\n• All information: maximum detail available" },
      { title: "Route Planning", content: "CHAPTER 2: ROUTE PLANNING\n\nECDIS enables comprehensive route planning with safety checks.\n\nPlanning Steps:\n• Define waypoints along the intended route\n• Set cross-track distance limits\n• Check for navigational hazards\n• Verify chart coverage and scale\n• Apply safety contour and safety depth settings\n\nSafety Settings:\n• Safety contour: minimum depth for safe navigation\n• Safety depth: highlighted in charts for awareness\n• Cross-track distance: maximum deviation from planned route\n• Anti-grounding cone: forward-looking danger detection" },
      { title: "Alarms and Indicators", content: "CHAPTER 3: ALARMS AND INDICATORS\n\nECDIS provides various alarms to alert the navigator to potential dangers.\n\nMandatory Alarms:\n• Crossing safety contour\n• Deviation from planned route\n• Position system failure\n• Chart not adequate for navigation\n\nWarning Indicators:\n• Approaching a waypoint\n• Entering a special area\n• Crossing a user-defined danger area\n• End of chart coverage\n\nAlarm Management:\nAll alarms should be acknowledged and appropriate action taken. Critical alarms cannot be disabled." },
    ],
  },
  {
    name: "Radar Systems",
    subtitle: "Marine Radar Operations Guide",
    pages: [
      { title: "Radar Fundamentals", content: "CHAPTER 1: RADAR FUNDAMENTALS\n\nMarine radar is essential for navigation and collision avoidance.\n\nOperating Principles:\n• Transmits electromagnetic pulses\n• Measures time for echo return\n• Displays targets on PPI (Plan Position Indicator)\n\nX-Band vs S-Band:\n• X-Band (3cm): better resolution, affected by rain\n• S-Band (10cm): better in heavy rain, lower resolution\n\nPerformance Standards:\n• Minimum detection range requirements\n• Bearing and range accuracy\n• Target discrimination capabilities" },
    ],
  },
  {
    name: "Celestial Navigation",
    subtitle: "Traditional Navigation Methods",
    pages: [
      { title: "Celestial Basics", content: "CHAPTER 1: CELESTIAL NAVIGATION BASICS\n\nCelestial navigation uses astronomical objects to determine position at sea.\n\nKey Instruments:\n• Sextant for measuring angles\n• Chronometer for accurate time\n• Nautical almanac for celestial data\n\nCommon Observations:\n• Sun sights for latitude and longitude\n• Star fixes using multiple stars\n• Polaris for latitude in northern hemisphere\n\nCalculation Methods:\n• Sight reduction tables\n• Intercept method (Marc St. Hilaire)\n• Position line plotting" },
    ],
  },
];

const getReferenceDocs = (title: string): ReferenceDoc[] => {
  const lower = title.toLowerCase();
  if (lower.includes("safety") || lower.includes("survival")) return safetyReferenceDocs;
  if (lower.includes("fire")) return fireReferenceDocs;
  if (lower.includes("navigation") || lower.includes("ecdis") || lower.includes("radar")) return navigationReferenceDocs;
  return safetyReferenceDocs; // fallback
};

const generateQuestions = (title: string): QuizQuestion[] => {
  const lower = title.toLowerCase();

  if (lower.includes("safety") || lower.includes("survival")) {
    return [
      { question: "What is the first action to take in an emergency at sea?", options: ["Sound the alarm and muster", "Call the coast guard", "Start the engine", "Check the weather"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "Which signal indicates 'abandon ship'?", options: ["One short blast", "Two long blasts", "Seven short + one long blast", "Three short blasts"], correctIndex: 2, points: 4, negativePoints: 0 },
      { question: "What should be checked before launching a liferaft?", options: ["Painter line secured", "Weather conditions", "Passenger count first", "Radio channel"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "How often should safety drills be conducted?", options: ["Monthly", "Annually", "Weekly", "Every 6 months"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "What does SOLAS stand for?", options: ["Safety of Life at Sea", "Standards of Life at Sea", "Safety of Logistics at Sea", "Systems of Life at Sea"], correctIndex: 0, points: 4, negativePoints: 0 },
    ];
  }

  if (lower.includes("fire")) {
    return [
      { question: "What are the three elements of the fire triangle?", options: ["Heat, fuel, oxygen", "Heat, water, fuel", "Oxygen, water, heat", "Fuel, CO2, heat"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "Which fire extinguisher is used for electrical fires?", options: ["Water", "CO2", "Foam", "Wet chemical"], correctIndex: 1, points: 4, negativePoints: 0 },
      { question: "What class is a flammable liquid fire?", options: ["Class A", "Class B", "Class C", "Class D"], correctIndex: 1, points: 4, negativePoints: 0 },
      { question: "What should you do before opening a door during a fire?", options: ["Open quickly", "Feel the door for heat", "Break it down", "Wait for instructions"], correctIndex: 1, points: 4, negativePoints: 0 },
      { question: "How often should fire extinguishers be inspected?", options: ["Monthly", "Annually", "Weekly", "Daily"], correctIndex: 0, points: 4, negativePoints: 0 },
    ];
  }

  if (lower.includes("navigation") || lower.includes("ecdis") || lower.includes("radar")) {
    return [
      { question: "What does ECDIS stand for?", options: ["Electronic Chart Display and Information System", "Electronic Course Display Info System", "Enhanced Chart Data Info System", "Electronic Chart Data Integration System"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "What is the primary purpose of ARPA?", options: ["Weather tracking", "Automatic Radar Plotting Aid", "Route planning", "Communication"], correctIndex: 1, points: 4, negativePoints: 0 },
      { question: "Which chart type does ECDIS primarily use?", options: ["Paper charts", "ENC (Electronic Navigational Charts)", "Raster charts only", "Satellite imagery"], correctIndex: 1, points: 4, negativePoints: 0 },
      { question: "What should be checked daily on ECDIS?", options: ["Chart updates and alarms", "Screen brightness only", "Keyboard function", "Printer output"], correctIndex: 0, points: 4, negativePoints: 0 },
      { question: "What is the minimum number of positioning systems required?", options: ["One", "Two independent systems", "Three", "None required"], correctIndex: 1, points: 4, negativePoints: 0 },
    ];
  }

  return [
    { question: "What is the primary purpose of this training module?", options: ["Regulatory compliance and safety", "Entertainment", "Physical fitness", "Marketing"], correctIndex: 0, points: 4, negativePoints: 0 },
    { question: "How should training materials be reviewed?", options: ["Quickly skim through", "Read thoroughly and take notes", "Only read summaries", "Skip to the quiz"], correctIndex: 1, points: 4, negativePoints: 0 },
    { question: "What should you do if you don't understand a concept?", options: ["Skip it", "Review the material again", "Guess on the quiz", "Ignore it"], correctIndex: 1, points: 4, negativePoints: 0 },
    { question: "Why is practical training important?", options: ["It's not important", "Hands-on experience reinforces learning", "It's only for beginners", "To fill time"], correctIndex: 1, points: 4, negativePoints: 0 },
    { question: "What should you do after completing this module?", options: ["Forget about it", "Apply the knowledge in practice", "Delete the materials", "Skip the next module"], correctIndex: 1, points: 4, negativePoints: 0 },
  ];
};

const QuizInterface = ({ title, onClose, onComplete, initialFinished = false, cachedResult, feedbackMandatory = true }: QuizInterfaceProps) => {
  const [questions] = useState(() => cachedResult?.questions ?? generateQuestions(title));
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(initialFinished);
  const [answers, setAnswers] = useState<(number | null)[]>(() => cachedResult?.answers ?? new Array(questions.length).fill(null));

  // Quick Reference state
  const [refDropdownOpen, setRefDropdownOpen] = useState(false);
  const [activeRefDoc, setActiveRefDoc] = useState<ReferenceDoc | null>(null);
  const [showDocList, setShowDocList] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const referenceDocs = getReferenceDocs(title);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRefDropdownOpen(false);
      }
    };
    if (refDropdownOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [refDropdownOpen]);

  const question = questions[currentQ];
  const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);
  const progressPct = Math.round(((currentQ) / questions.length) * 100);
  const isLastQuestion = currentQ === questions.length - 1;
  const letterLabels = ["A", "B", "C", "D"];

  const computeScore = (ans: (number | null)[]) =>
    questions.reduce((sum, q, i) => sum + (ans[i] === q.correctIndex ? q.points : 0), 0);

  const handleSelectAnswer = (idx: number) => {
    setSelectedAnswer(idx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = selectedAnswer;
    setAnswers(newAnswers);

    if (isLastQuestion) {
      setFinished(true);
      return;
    }
    setCurrentQ((q) => q + 1);
    setSelectedAnswer(newAnswers[currentQ + 1]);
  };

  const handlePrev = () => {
    if (currentQ === 0) return;
    setCurrentQ((q) => q - 1);
    setSelectedAnswer(answers[currentQ - 1]);
  };

  const handleSkip = () => {
    if (isLastQuestion) {
      setFinished(true);
      return;
    }
    setCurrentQ((q) => q + 1);
    setSelectedAnswer(answers[currentQ + 1]);
  };

  const handleContinue = () => {
    const score = computeScore(answers);
    onComplete({ score, total: totalPoints, questions, answers });
  };

  const handleSelectRefDoc = (doc: ReferenceDoc) => {
    setRefDropdownOpen(false);
    setActiveRefDoc(doc);
  };

  if (finished) {
    const score = computeScore(answers);
    const pct = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center px-5">
        <div className="text-center max-w-sm w-full">
          {/* Stars decoration */}
          <div className="relative mb-8">
            <div className="flex items-end justify-center gap-3">
              <Star className="w-10 h-10 text-warning" strokeWidth={2.5} />
              <Star className="w-14 h-14 text-warning" strokeWidth={2.5} />
              <Star className="w-10 h-10 text-warning" strokeWidth={2.5} />
            </div>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="w-3 h-3 rounded-full bg-warning/70 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-primary/40 inline-block" />
              <span className="w-2 h-2 rounded-full bg-destructive/30 inline-block" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-3">Congratulations!</h2>

          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex flex-col items-center bg-card border border-border rounded-2xl px-6 py-4 flex-1">
              <span className="text-3xl font-bold text-primary">{score}</span>
              <span className="text-xs text-muted-foreground mt-1">Score</span>
            </div>
            <div className="flex flex-col items-center bg-card border border-border rounded-2xl px-6 py-4 flex-1">
              <span className="text-3xl font-bold text-foreground">{totalPoints}</span>
              <span className="text-xs text-muted-foreground mt-1">Total Points</span>
            </div>
            <div className="flex flex-col items-center bg-card border border-border rounded-2xl px-6 py-4 flex-1">
              <span className="text-3xl font-bold text-primary">{pct}%</span>
              <span className="text-xs text-muted-foreground mt-1">Percentage</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-10">
            Great job! You've successfully completed the course—please share your feedback to help us improve.
          </p>

          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleContinue}
              className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Continue to Feedback
            </button>
            {!feedbackMandatory && (
              <button
                onClick={() => onComplete({ score, total: totalPoints, questions, answers, skippedFeedback: true } as any)}
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Skip
              </button>
            )}
            <button
              onClick={() => onComplete({ score, total: totalPoints, questions, answers, viewAnswers: true } as any)}
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            >
              View Answers
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
            <X className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <p className="text-xs text-muted-foreground">Lesson {currentQ + 1}</p>
            <p className="text-sm font-semibold text-foreground">
              Title: <span className="text-primary">{title}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={currentQ === 0}
            className="flex items-center gap-1 text-sm text-foreground disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            onClick={() => selectedAnswer !== null && handleNext()}
            disabled={selectedAnswer === null}
            className="flex items-center gap-1 text-sm text-foreground disabled:opacity-30"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-muted-foreground font-medium">Progress</span>
          <span className="text-xs text-muted-foreground font-medium">{progressPct}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Question content */}
      <div className="flex-1 px-5 pb-4 overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-primary">Question {currentQ + 1}</span>
          </div>

          {/* Quick Reference Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setRefDropdownOpen(!refDropdownOpen)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors"
            >
              Quick Reference
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${refDropdownOpen ? "rotate-180" : ""}`} />
            </button>
            {refDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-56 bg-card border border-border rounded-xl shadow-lg z-50 py-2 overflow-hidden">
                {referenceDocs.map((doc) => (
                  <button
                    key={doc.name}
                    onClick={() => handleSelectRefDoc(doc)}
                    className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    {doc.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs px-2.5 py-1 rounded-full bg-accent text-primary font-medium border border-border">
            Points : {question.points}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-destructive/10 text-destructive font-medium border border-destructive/20">
            Negative points : {question.negativePoints}
          </span>
        </div>

        <h3 className="text-base font-bold text-foreground mb-6 leading-relaxed">{question.question}</h3>

        <div className="flex flex-col gap-4">
          {question.options.map((option, idx) => {
            const isSelected = idx === selectedAnswer;
            return (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(idx)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-card shadow-sm"
                    : "border-border/50 bg-card/50 hover:border-border"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {letterLabels[idx]}
                </div>
                <span className={`text-sm font-medium ${isSelected ? "text-foreground" : "text-foreground/80"}`}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom buttons */}
      <div className="px-5 pb-6 pt-3 border-t border-border flex gap-3">
        <button
          onClick={handleSkip}
          className="flex-1 py-3.5 rounded-xl font-semibold text-sm border-2 border-border text-foreground hover:bg-muted transition-colors"
        >
          Skip
        </button>
        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className="flex-1 py-3.5 rounded-xl font-semibold text-sm transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isLastQuestion ? "See Results" : "Next Question"}
        </button>
      </div>

      {/* PDF Bottom Sheet */}
      {activeRefDoc && (
        <QuickReferencePdfSheet
          document={activeRefDoc}
          onClose={() => { setActiveRefDoc(null); setShowDocList(false); }}
          onSwitchDoc={() => {
            setActiveRefDoc(null);
            setRefDropdownOpen(true);
          }}
        />
      )}
    </div>
  );
};

export default QuizInterface;
