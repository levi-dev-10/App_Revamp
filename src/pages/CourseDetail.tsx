import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useActiveVideo } from "@/contexts/ActiveVideoContext";
import {
  ArrowLeft, Clock, BookOpen, CheckCircle, Play, Download,
  ChevronDown, ChevronUp, Lock, Video, FileText, HelpCircle,
  RotateCcw, History, BadgeCheck, X, CheckCircle2, XCircle, Star, RefreshCw,
  Pause, Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import VideoPlayer from "@/components/VideoPlayer";
import PdfViewer from "@/components/PdfViewer";
import QuizInterface, { QuizResult } from "@/components/QuizInterface";
import FeedbackModal from "@/components/FeedbackModal";
import GroupTrainingFlow from "@/components/GroupTrainingFlow";
import AttendanceReviewFlow from "@/components/AttendanceReviewFlow";
import { useDownload } from "@/contexts/DownloadContext";
import { useNetwork } from "@/contexts/NetworkContext";

import courseStcw from "@/assets/course-stcw.jpg";
import courseFirePrevention from "@/assets/course-fire-prevention.jpg";
import courseNavigation from "@/assets/course-navigation.jpg";
import courseEcdis from "@/assets/course-ecdis.jpg";
import courseEngineering from "@/assets/course-engineering.jpg";
import courseMedical from "@/assets/course-medical.jpg";
import courseSecurity from "@/assets/course-security.jpg";
import courseSurvival from "@/assets/course-survival.jpg";
import courseFireSafety from "@/assets/course-fire-safety.jpg";
import courseCommunication from "@/assets/course-communication.jpg";

// --- Types ---
interface ContentItem {
  title: string;
  type: "video" | "pdf" | "quiz";
  duration: string;
  completed: boolean;
}

interface Lesson {
  title: string;
  description: string;
  status: "Completed" | "In Progress" | "Locked";
  progress: number;
  contents: ContentItem[];
}

interface CourseData {
  id: number;
  title: string;
  tagline: string;
  instructor: string;
  instructorRole: string;
  image: string;
  duration: string;
  lessonsCount: number;
  completedLessons: number;
  progress: number;
  description: string;
  feedbackMandatory: boolean;
  categories: string[];
  lessons: Lesson[];
}

// --- Course data ---
const allCourses: Record<number, CourseData> = {
  1: {
    id: 1, title: "STCW Basic Safety Training", tagline: "This module covers the essential STCW Basic Safety Training requirements for all seafarers...", instructor: "Capt. Sarah Chen", instructorRole: "Maritime Safety Instructor",
    image: courseStcw, duration: "4h 30m", lessonsCount: 2, completedLessons: 1, progress: 50,
    feedbackMandatory: false,
    categories: ["Safety Training", "Maritime", "STCW", "Survival", "Fire Prevention"],
    description: "This module covers the essential STCW Basic Safety Training requirements for all seafarers. It addresses personal survival techniques, fire prevention and firefighting, elementary first aid, and personal safety and social responsibilities onboard.\n\nLearning Outcomes\nBy completing this course, you will be able to apply personal survival techniques, understand fire prevention measures, perform elementary first aid, and fulfil your safety and social responsibilities onboard.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Personal Safety Fundamentals", description: "This lesson covers the essential principles of personal safety onboard vessels. You will learn about:\n• Identifying common hazards in the maritime environment\n• Personal protective equipment (PPE) selection and proper usage\n• Safe movement techniques on deck and in confined spaces\n• Emergency muster procedures and abandon ship protocols\n• Understanding safety signage, alarms, and communication systems used onboard\n• Risk assessment fundamentals for daily shipboard operations\n• Reporting procedures for unsafe conditions and near-miss incidents", status: "Completed", progress: 100, contents: [
        { title: "Welcome & Course Overview", type: "video", duration: "8 min", completed: true },
        { title: "Safety Regulations Guide", type: "pdf", duration: "15 min", completed: true },
        { title: "Safety Basics Quiz", type: "quiz", duration: "10 min", completed: true },
      ]},
      { title: "Fire Prevention Basics", description: "This lesson introduces the fundamentals of fire prevention at sea. Key topics include:\n• Understanding the fire triangle and how fires start onboard\n• Classification of marine fires (Class A, B, C, D, and K)\n• Proper storage and handling of flammable materials\n• Fire detection systems and their maintenance requirements\n• Use of portable fire extinguishers and fixed firefighting systems\n• Fire prevention routines and hot work safety procedures\n• Emergency fire response and evacuation route planning for different vessel types", status: "In Progress", progress: 33, contents: [
        { title: "Types of Fires at Sea", type: "video", duration: "22 min", completed: true },
        { title: "Fire Equipment Manual", type: "pdf", duration: "12 min", completed: false },
        { title: "Fire Prevention Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  2: {
    id: 2, title: "Fire Prevention & Fire Fighting", tagline: "This module covers advanced fire prevention and firefighting techniques specific to maritime environments...", instructor: "Capt. Michael Torres", instructorRole: "Fire Safety Specialist",
    image: courseFirePrevention, duration: "3h 15m", lessonsCount: 2, completedLessons: 2, progress: 100,
    feedbackMandatory: true,
    categories: ["Fire Safety", "Marine", "Engineering", "Operations", "Vessel", "Sea"],
    description: "This module covers advanced fire prevention and firefighting techniques specific to maritime environments. It addresses fire chemistry, detection systems, firefighting equipment, and emergency response procedures onboard vessels.\n\nLearning Outcomes\nBy completing this course, you will be able to understand fire behaviour, operate detection and alarm systems, use firefighting equipment effectively, and coordinate emergency fire response.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Fire Chemistry & Behaviour", description: "Explore the science behind fire and how it behaves in marine environments. This lesson covers:\n• The fire tetrahedron and chemical chain reactions\n• How ventilation, fuel load, and compartment geometry affect fire growth\n• Flashover, backdraft, and smoke explosion phenomena\n• Thermal layering and smoke behaviour in enclosed shipboard spaces\n• Case studies of major maritime fire incidents and lessons learned\n• Practical demonstrations of fire behaviour in controlled environments\n• Understanding fire modelling and prediction for shipboard scenarios", status: "Completed", progress: 100, contents: [
        { title: "Introduction to Fire Science", type: "video", duration: "18 min", completed: true },
        { title: "Fire Triangle Reference", type: "pdf", duration: "10 min", completed: true },
        { title: "Knowledge Check", type: "quiz", duration: "8 min", completed: true },
      ]},
      { title: "Detection & Alarm Systems", description: "Learn about the various fire detection and alarm systems used onboard vessels. Topics include:\n• Types of fire detectors: smoke, heat, flame, and multi-sensor detectors\n• Fixed fire detection system architecture and zone mapping\n• Alarm panel operation, fault finding, and system reset procedures\n• Integration with vessel management systems and bridge equipment\n• Testing and maintenance schedules per SOLAS requirements\n• Manual call points and their strategic placement throughout the vessel\n• Understanding false alarm management and response protocols", status: "Completed", progress: 100, contents: [
        { title: "Shipboard Detection Systems", type: "video", duration: "22 min", completed: true },
        { title: "Alarm Protocols", type: "pdf", duration: "12 min", completed: true },
        { title: "Detection Quiz", type: "quiz", duration: "8 min", completed: true },
      ]},
    ],
  },
  3: {
    id: 3, title: "Advanced Navigation Systems", tagline: "This module explains how modern navigation technologies are used onboard vessels...", instructor: "Capt. James Morrison", instructorRole: "Senior Navigation Officer",
    image: courseNavigation, duration: "6h 00m", lessonsCount: 2, completedLessons: 1, progress: 50,
    feedbackMandatory: false,
    categories: ["Submarine Navigation", "Marine", "Navigational Skills", "Engineering", "Operations", "Vessel", "Sea", "Skills", "Celestial Navigation"],
    description: "This module explains how modern navigation technologies are used onboard vessels. It covers ECDIS, radar systems, integrated bridge systems, and satellite navigation to ensure safe and efficient passage planning.\n\nLearning Outcomes\nBy completing this course, you will be able to operate modern navigation systems, interpret electronic chart data, use radar and ARPA effectively, and plan safe voyages using integrated bridge equipment.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Introduction to Modern Navigation", description: "This lesson provides a comprehensive overview of modern maritime navigation systems. You will explore:\n• Evolution from celestial navigation to satellite-based systems\n• Overview of GPS, GLONASS, and Galileo positioning systems\n• Electronic chart display and information systems fundamentals\n• Radar and ARPA integration with modern bridge equipment\n• Automatic Identification System (AIS) operation and data interpretation\n• Bridge team management and navigation watch procedures\n• Understanding the regulatory framework governing electronic navigation", status: "Completed", progress: 100, contents: [
        { title: "Welcome & Course Overview", type: "video", duration: "8 min", completed: true },
        { title: "History of Maritime Navigation", type: "pdf", duration: "22 min", completed: true },
        { title: "Knowledge Check Quiz", type: "quiz", duration: "10 min", completed: true },
      ]},
      { title: "ECDIS Deep Dive", description: "Take a deep dive into the Electronic Chart Display and Information System. Key learning points include:\n• ECDIS hardware components and system architecture\n• Electronic Navigational Charts (ENC) data structure and symbology\n• Route planning, monitoring, and voyage recording features\n• Alarm and indication management for safe navigation\n• Chart update procedures and permit management systems\n• ECDIS backup requirements and contingency planning\n• Practical exercises in route planning using real-world scenarios", status: "In Progress", progress: 33, contents: [
        { title: "ECDIS Interface Walkthrough", type: "video", duration: "30 min", completed: true },
        { title: "ECDIS Reference Manual", type: "pdf", duration: "20 min", completed: false },
        { title: "ECDIS Assessment Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  4: {
    id: 4, title: "ECDIS Operations", tagline: "This module provides comprehensive ECDIS training for operational proficiency and type-specific certification...", instructor: "Capt. Anna Petrov", instructorRole: "ECDIS Specialist",
    image: courseEcdis, duration: "5h 00m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["ECDIS", "Navigation", "Chart Systems", "Operations"],
    description: "This module provides comprehensive ECDIS training for operational proficiency and type-specific certification. It covers chart data management, route planning, monitoring, and regulatory compliance requirements.\n\nLearning Outcomes\nBy completing this course, you will be able to configure ECDIS displays, manage electronic charts, plan and monitor routes, and meet type-specific certification requirements.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "ECDIS Fundamentals", description: "Master the fundamental concepts and operational requirements of ECDIS. This lesson covers:\n• IMO performance standards for ECDIS equipment\n• Understanding chart datums and coordinate reference systems\n• Display settings, colour palettes, and symbol presentation\n• Safety contour and safety depth configuration\n• User chart creation and manual updates\n• Sensor integration including GPS, gyro compass, and echo sounder\n• Type-specific training requirements and certification pathways", status: "In Progress", progress: 0, contents: [
        { title: "ECDIS Introduction", type: "video", duration: "25 min", completed: false },
        { title: "Chart Data Reference", type: "pdf", duration: "15 min", completed: false },
        { title: "Fundamentals Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
      { title: "Route Planning & Monitoring", description: "Learn advanced route planning and monitoring techniques using ECDIS. Topics include:\n• Voyage planning best practices and regulatory requirements\n• Creating and editing routes with waypoint management\n• Setting cross-track distance limits and safety parameters\n• Real-time route monitoring and deviation alerts\n• Integrating weather routing data with ECDIS planning\n• Passage planning in restricted waters and traffic separation schemes\n• Documentation and record-keeping requirements for voyage plans", status: "Locked", progress: 0, contents: [
        { title: "Route Planning Procedures", type: "video", duration: "28 min", completed: false },
        { title: "Route Safety Checklist", type: "pdf", duration: "12 min", completed: false },
        { title: "Planning Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  5: {
    id: 5, title: "Marine Engineering Basics", tagline: "This module covers essential marine engineering concepts including propulsion systems, auxiliary machinery, and maintenance procedures...", instructor: "Eng. Carlos Rivera", instructorRole: "Chief Engineer",
    image: courseEngineering, duration: "4h 45m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Engineering", "Propulsion", "Marine", "Maintenance"],
    description: "This module covers essential marine engineering concepts including propulsion systems, auxiliary machinery, and maintenance procedures. It prepares engineers for safe and efficient engine room operations.\n\nLearning Outcomes\nBy completing this course, you will be able to understand propulsion system operation, manage auxiliary machinery, perform routine maintenance, and respond to engine room emergencies.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Propulsion Systems", description: "Understand the core propulsion systems found on modern vessels. This lesson covers:\n• Diesel engine fundamentals: two-stroke and four-stroke operation\n• Fuel injection systems and combustion management\n• Turbocharging and scavenging processes\n• Propeller shaft arrangements and stern tube bearings\n• Engine room safety procedures and emergency operations\n• Performance monitoring and fuel consumption optimisation\n• Environmental regulations affecting propulsion system design and operation", status: "In Progress", progress: 0, contents: [
        { title: "Engine Room Overview", type: "video", duration: "20 min", completed: false },
        { title: "Propulsion Manual", type: "pdf", duration: "18 min", completed: false },
        { title: "Propulsion Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
      { title: "Auxiliary Systems", description: "Explore the auxiliary machinery and systems essential for vessel operations. Key topics include:\n• Freshwater generation: evaporators and reverse osmosis systems\n• Compressed air systems and starting air arrangements\n• Steering gear mechanisms and emergency steering procedures\n• Bilge and ballast system operations and management\n• Refrigeration and air conditioning plant maintenance\n• Electrical power generation and distribution onboard\n• Planned maintenance systems and spare parts management strategies", status: "Locked", progress: 0, contents: [
        { title: "Auxiliary Equipment Guide", type: "video", duration: "22 min", completed: false },
        { title: "Maintenance Checklist", type: "pdf", duration: "12 min", completed: false },
        { title: "Systems Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  6: {
    id: 6, title: "Medical First Aid at Sea", tagline: "This module covers emergency medical care procedures and first aid techniques for maritime environments...", instructor: "Dr. Emily Watson", instructorRole: "Maritime Medical Officer",
    image: courseMedical, duration: "3h 30m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Medical", "First Aid", "Emergency", "Maritime"],
    description: "This module covers emergency medical care procedures and first aid techniques for maritime environments. It addresses life support, trauma management, and communication with shore-based medical services.\n\nLearning Outcomes\nBy completing this course, you will be able to perform CPR and use AED equipment, manage trauma and wounds, administer basic medications, and coordinate with medical advisory services.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Basic Life Support", description: "Learn essential life-saving techniques for medical emergencies at sea. This lesson covers:\n• Cardiopulmonary resuscitation (CPR) for adults, children, and infants\n• Automated External Defibrillator (AED) operation and electrode placement\n• Recovery position and airway management techniques\n• Choking response procedures and the Heimlich manoeuvre\n• Recognition of cardiac arrest, stroke, and anaphylaxis symptoms\n• Basic wound assessment and haemorrhage control methods\n• Communication with shore-based medical advisory services (TMAS)", status: "In Progress", progress: 0, contents: [
        { title: "CPR & AED Procedures", type: "video", duration: "20 min", completed: false },
        { title: "BLS Reference Guide", type: "pdf", duration: "15 min", completed: false },
        { title: "BLS Assessment", type: "quiz", duration: "10 min", completed: false },
      ]},
      { title: "Trauma & Wound Care", description: "Develop skills for managing traumatic injuries in maritime settings. Key topics include:\n• Assessment of trauma patients using the ABCDE approach\n• Fracture immobilisation and splinting techniques\n• Burn classification and initial treatment protocols\n• Wound cleaning, closure, and infection prevention\n• Head, spinal, and chest injury management onboard\n• Pain management and medication administration guidelines\n• Patient documentation, monitoring, and evacuation preparation procedures", status: "Locked", progress: 0, contents: [
        { title: "Trauma Response Techniques", type: "video", duration: "22 min", completed: false },
        { title: "Wound Care Manual", type: "pdf", duration: "12 min", completed: false },
        { title: "Trauma Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  7: {
    id: 7, title: "Maritime Security Awareness", tagline: "This module covers ISPS Code compliance and maritime security procedures for all seafarers...", instructor: "Capt. David Kim", instructorRole: "Security Officer",
    image: courseSecurity, duration: "2h 30m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Security", "ISPS", "Maritime", "Compliance"],
    description: "This module covers ISPS Code compliance and maritime security procedures for all seafarers. It addresses threat recognition, access control, security levels, and coordination with port authorities.\n\nLearning Outcomes\nBy completing this course, you will be able to understand ISPS Code requirements, recognise security threats, implement access control measures, and respond to security incidents.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "ISPS Code Overview", description: "Gain a thorough understanding of the International Ship and Port Facility Security Code. This lesson covers:\n• History and purpose of the ISPS Code post-9/11 maritime security\n• Ship security levels (1, 2, and 3) and corresponding measures\n• Roles and responsibilities of the Ship Security Officer (SSO)\n• Ship Security Plan (SSP) development and implementation\n• Security assessment methodologies and vulnerability analysis\n• Interaction with port facility security officers and authorities\n• Continuous Synopsis Record (CSR) and documentation requirements", status: "In Progress", progress: 0, contents: [
        { title: "Security Regulations", type: "video", duration: "18 min", completed: false },
        { title: "ISPS Reference Document", type: "pdf", duration: "12 min", completed: false },
        { title: "ISPS Knowledge Check", type: "quiz", duration: "8 min", completed: false },
      ]},
      { title: "Threat Recognition & Response", description: "Learn to identify and respond to security threats in maritime operations. Key topics include:\n• Common security threats: piracy, terrorism, smuggling, and stowaways\n• Surveillance detection and counter-surveillance techniques\n• Access control procedures for crew, passengers, and visitors\n• Baggage and cargo screening protocols and inspection methods\n• Response procedures for bomb threats and suspicious packages\n• Coordination with naval forces and maritime security centres\n• Post-incident reporting, evidence preservation, and debriefing procedures", status: "Locked", progress: 0, contents: [
        { title: "Identifying Security Threats", type: "video", duration: "20 min", completed: false },
        { title: "Response Protocols", type: "pdf", duration: "10 min", completed: false },
        { title: "Response Quiz", type: "quiz", duration: "8 min", completed: false },
      ]},
    ],
  },
  8: {
    id: 8, title: "Survival Techniques", tagline: "This module covers personal survival techniques including liferaft operations, survival craft procedures, distress signalling, and rescue coordination at sea...", instructor: "Capt. Rachel Green", instructorRole: "Survival Training Expert",
    image: courseSurvival, duration: "3h 00m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Survival", "Liferaft", "Safety", "Maritime"],
    description: "This module covers personal survival techniques including liferaft operations, survival craft procedures, distress signalling, and rescue coordination at sea.\n\nLearning Outcomes\nBy completing this course, you will be able to use survival equipment, operate liferafts, deploy distress signals, and coordinate with rescue services effectively.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "Survival Equipment & Signals", description: "Learn about the survival equipment and signalling devices available onboard vessels. This lesson covers:\n• Types of life-saving appliances: lifejackets, immersion suits, and lifebuoys\n• Pyrotechnic distress signals: flares, rockets, and smoke signals\n• Electronic position indicating devices (EPIRBs and SARTs)\n• Personal locator beacons and their activation procedures\n• Helicopter rescue techniques and winching operations\n• Hypothermia prevention and cold water survival strategies\n• Search and rescue coordination and communication with rescue authorities", status: "In Progress", progress: 0, contents: [
        { title: "Survival Equipment Overview", type: "video", duration: "20 min", completed: false },
        { title: "Signalling Devices Guide", type: "pdf", duration: "12 min", completed: false },
        { title: "Equipment Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
      { title: "Liferaft Operations", description: "Master the procedures for launching, boarding, and operating survival craft. Key topics include:\n• Types of liferafts: inflatable, rigid, and davit-launched configurations\n• Launching procedures including hydrostatic release mechanisms\n• Boarding techniques from vessel and from water in various sea states\n• Liferaft equipment inventory and proper usage of each item\n• Water rationing, food management, and seasickness prevention\n• Maintaining morale and leadership in survival situations\n• Navigation and sail rigging techniques for directing liferaft movement", status: "Locked", progress: 0, contents: [
        { title: "Launching & Boarding Procedures", type: "video", duration: "22 min", completed: false },
        { title: "Liferaft Manual", type: "pdf", duration: "15 min", completed: false },
        { title: "Liferaft Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  9: {
    id: 9, title: "Environmental Protection", tagline: "This module covers MARPOL regulations and best practices for environmental protection at sea...", instructor: "Eng. Priya Patel", instructorRole: "Environmental Officer",
    image: courseFireSafety, duration: "2h 45m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Environmental", "MARPOL", "Pollution", "Maritime"],
    description: "This module covers MARPOL regulations and best practices for environmental protection at sea. It addresses pollution prevention, waste management, emissions control, and regulatory compliance.\n\nLearning Outcomes\nBy completing this course, you will be able to understand MARPOL annexes, implement pollution prevention measures, manage waste correctly, and ensure environmental compliance.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "MARPOL Regulations", description: "Understand the international regulations for preventing pollution from ships. This lesson covers:\n• Overview of MARPOL 73/78 convention and its six annexes\n• Annex I: Oil pollution prevention and oily water separator operation\n• Annex II: Noxious liquid substances control and tank cleaning procedures\n• Annex IV: Sewage treatment and discharge requirements\n• Annex V: Garbage management plans and disposal restrictions\n• Annex VI: Air pollution, SOx/NOx emission limits, and EEDI requirements\n• Oil Record Book entries and documentation compliance for inspections", status: "In Progress", progress: 0, contents: [
        { title: "MARPOL Overview", type: "video", duration: "18 min", completed: false },
        { title: "Annexes Reference Guide", type: "pdf", duration: "14 min", completed: false },
        { title: "MARPOL Quiz", type: "quiz", duration: "8 min", completed: false },
      ]},
      { title: "Pollution Prevention", description: "Learn practical measures for preventing marine pollution during vessel operations. Key topics include:\n• Ballast water management and treatment system operation\n• Anti-fouling system regulations and hull coating management\n• Bunker operations and oil spill prevention procedures\n• Ship recycling convention and green ship design principles\n• Emission monitoring systems and scrubber technology\n• Special area and emission control area navigation requirements\n• Emergency response to accidental discharge and spill containment techniques", status: "Locked", progress: 0, contents: [
        { title: "Waste Management Practices", type: "video", duration: "20 min", completed: false },
        { title: "Waste Management Guide", type: "pdf", duration: "15 min", completed: false },
        { title: "Pollution Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
    ],
  },
  10: {
    id: 10, title: "Maritime Communication Systems", tagline: "This module provides comprehensive training in GMDSS and maritime communication systems...", instructor: "Capt. Ahmed Hassan", instructorRole: "GMDSS Instructor",
    image: courseCommunication, duration: "3h 00m", lessonsCount: 2, completedLessons: 0, progress: 0,
    feedbackMandatory: true,
    categories: ["Communication", "GMDSS", "VHF", "Maritime"],
    description: "This module provides comprehensive training in GMDSS and maritime communication systems. It covers VHF operations, DSC alerting, satellite communications, and distress procedures.\n\nLearning Outcomes\nBy completing this course, you will be able to operate GMDSS equipment, perform DSC alerting, use VHF radio correctly, and handle maritime distress communications.\n\nLanguages & Subtitles\nAvailable in multiple languages with subtitles (subject to availability) to support multinational crews.\n\nCourse Format\nDesigned using a blend of:\n🎬 Video lessons\n🎧 Audio learning (podcast-style)\n📄 Supporting documents for reference\n📝 Interactive quiz for assessment\n\nAccess & Usage\nAccess all materials through the Seaverse platform. Review the content, refer to documents as needed, and complete the quiz to reinforce learning.\n\nMake full use of Seaverse — Happy Learning!",
    lessons: [
      { title: "GMDSS Overview", description: "Learn the architecture and components of the Global Maritime Distress and Safety System. This lesson covers:\n• GMDSS sea areas (A1, A2, A3, A4) and equipment requirements\n• Digital Selective Calling (DSC) operation and distress alerting\n• NAVTEX and SafetyNET for maritime safety information reception\n• Satellite communication systems: Inmarsat and Cospas-Sarsat\n• Search and rescue transponder (SART) operation and testing\n• Emergency Position Indicating Radio Beacon (EPIRB) management\n• GMDSS radio log maintenance and required radio watch-keeping procedures", status: "In Progress", progress: 0, contents: [
        { title: "GMDSS Architecture", type: "video", duration: "20 min", completed: false },
        { title: "Equipment Reference", type: "pdf", duration: "15 min", completed: false },
        { title: "GMDSS Quiz", type: "quiz", duration: "10 min", completed: false },
      ]},
      { title: "VHF Operations", description: "Master VHF radio communication procedures for maritime operations. Key topics include:\n• VHF radio equipment operation and channel selection procedures\n• Standard marine communication phrases and phonetic alphabet\n• Distress, urgency, and safety communication priorities and protocols\n• Digital Selective Calling on VHF Channel 70 for automated alerting\n• Bridge-to-bridge communication and vessel traffic service reporting\n• Port operations and pilotage communication requirements\n• Radio discipline, testing procedures, and common communication errors to avoid", status: "Locked", progress: 0, contents: [
        { title: "VHF Radio Procedures", type: "video", duration: "18 min", completed: false },
        { title: "Phonetic Alphabet Guide", type: "pdf", duration: "8 min", completed: false },
        { title: "VHF Quiz", type: "quiz", duration: "8 min", completed: false },
      ]},
    ],
  },
};

const contentTypeIcon: Record<string, React.ElementType> = {
  video: Video,
  pdf: FileText,
  quiz: HelpCircle,
};

// --- Active content state ---
type ActiveContent =
  | { type: "video"; title: string; lessonIdx: number; contentIdx: number }
  | { type: "pdf"; title: string; lessonIdx: number; contentIdx: number }
  | { type: "quiz"; title: string; lessonIdx: number; contentIdx: number }
  | null;

// --- Assessment Answers Full Screen ---
interface AssessmentAnswersPopupProps {
  result: QuizResult;
  onClose: () => void;
}

const letterLabels = ["A", "B", "C", "D"];

const AssessmentAnswersPopup = ({ result, onClose }: AssessmentAnswersPopupProps) => {
  const { questions, answers } = result;

  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-4 border-b border-border flex-shrink-0">
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-foreground hover:text-muted-foreground transition-colors">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-base font-bold text-foreground">Assessment Answers</h2>
      </div>

      {/* Questions list */}
      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-8">
        {questions.map((q, qi) => {
          const userAnswer = answers[qi];
          const isCorrect = userAnswer === q.correctIndex;
          return (
            <div key={qi}>
              {/* Question label + text */}
              <p className="text-sm font-bold text-primary mb-2">Question {qi + 1}</p>
              <p className="text-sm font-bold text-foreground leading-snug mb-4">{q.question}</p>

              {/* Options */}
              <div className="flex flex-col gap-3">
                {q.options.map((opt, oi) => {
                  const isCorrectOpt = oi === q.correctIndex;
                  const isUserOpt = oi === userAnswer;
                  const isWrong = isUserOpt && !isCorrectOpt;

                  let rowClass = "flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-colors ";
                  let badgeClass = "w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ";
                  let textClass = "text-sm flex-1 ";

                  if (isCorrectOpt) {
                    rowClass += "border-primary bg-primary/5";
                    badgeClass += "bg-primary text-primary-foreground";
                    textClass += "text-foreground font-medium";
                  } else if (isWrong) {
                    rowClass += "border-destructive bg-destructive/5";
                    badgeClass += "bg-destructive text-destructive-foreground";
                    textClass += "text-foreground";
                  } else {
                    rowClass += "border-border bg-background";
                    badgeClass += "bg-muted text-muted-foreground";
                    textClass += "text-muted-foreground";
                  }

                  return (
                    <div key={oi} className={rowClass}>
                      <div className={badgeClass}>{letterLabels[oi]}</div>
                      <span className={textClass}>{opt}</span>
                      {isCorrectOpt && (
                        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                      {isWrong && (
                        <div className="w-7 h-7 rounded-full bg-destructive flex items-center justify-center flex-shrink-0">
                          <XCircle className="w-4 h-4 text-destructive-foreground" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setActiveVideo } = useActiveVideo();
  const [activeTab, setActiveTab] = useState<"overview" | "lessons">("lessons");
  const [expandedLesson, setExpandedLesson] = useState<number | null>(0);
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<number | string, boolean>>({});
  const [activeContent, setActiveContent] = useState<ActiveContent>(null);
  const [courseState, setCourseState] = useState<Record<number, CourseData>>(() => JSON.parse(JSON.stringify(allCourses)));
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackDone, setFeedbackDone] = useState(() => localStorage.getItem(`seaverse_feedback_done_${id}`) === "true");
  const [feedbackSkipped, setFeedbackSkipped] = useState(() => localStorage.getItem(`seaverse_feedback_skipped_${id}`) === "true");
  const [lastQuizResult, setLastQuizResult] = useState<QuizResult | null>(null);
  const [showAnswersPopup, setShowAnswersPopup] = useState(false);
  const [showCongratsScreen, setShowCongratsScreen] = useState(false);
  const [showGroupTraining, setShowGroupTraining] = useState(false);
  const [isGroupSession, setIsGroupSession] = useState(false);
  const [showAttendanceReview, setShowAttendanceReview] = useState(false);
  const [showGroupCongrats, setShowGroupCongrats] = useState(false);
  const [showStartOverDialog, setShowStartOverDialog] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [downloadState, setDownloadState] = useState<"idle" | "downloading" | "paused" | "downloaded">("idle");
  const [downloadProgress, setDownloadProgress] = useState(0);
  const downloadTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { downloadedCourses } = useDownload();
  const { isOnline } = useNetwork();
  const isDownloaded = !isOnline || downloadedCourses.has(Number(id)) || downloadState === "downloaded";

  const course = courseState[Number(id)];

  // Sync active video context
  useEffect(() => {
    if (activeContent?.type === "video" && course) {
      const lesson = course.lessons[activeContent.lessonIdx];
      setActiveVideo({
        title: activeContent.title,
        courseTitle: course.title,
        lessonTitle: lesson.title,
      });
    } else {
      setActiveVideo(null);
    }
    return () => setActiveVideo(null);
  }, [activeContent, course, setActiveVideo]);

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Course not found.</p>
      </div>
    );
  }

  const handleContentClick = (lessonIdx: number, contentIdx: number) => {
    const lesson = course.lessons[lessonIdx];
    if (lesson.status === "Locked") return;
    const item = lesson.contents[contentIdx];
    setActiveContent({ type: item.type, title: item.title, lessonIdx, contentIdx });
  };

  const markContentComplete = (lessonIdx: number, contentIdx: number) => {
    setCourseState((prev) => {
      const updated = JSON.parse(JSON.stringify(prev)) as Record<number, CourseData>;
      const c = updated[Number(id)];
      const lesson = c.lessons[lessonIdx];
      lesson.contents[contentIdx].completed = true;

      const completedCount = lesson.contents.filter((ci) => ci.completed).length;
      lesson.progress = Math.round((completedCount / lesson.contents.length) * 100);

      if (lesson.progress === 100) {
        lesson.status = "Completed";
        if (lessonIdx + 1 < c.lessons.length && c.lessons[lessonIdx + 1].status === "Locked") {
          c.lessons[lessonIdx + 1].status = "In Progress";
        }
      } else {
        lesson.status = "In Progress";
      }

      const totalItems = c.lessons.reduce((s, l) => s + l.contents.length, 0);
      const doneItems = c.lessons.reduce((s, l) => s + l.contents.filter((ci) => ci.completed).length, 0);
      c.progress = Math.round((doneItems / totalItems) * 100);
      c.completedLessons = c.lessons.filter((l) => l.status === "Completed").length;

      return updated;
    });
  };

  const getNextContent = (lessonIdx: number, contentIdx: number, lessons: Lesson[], skipQuiz = false) => {
    for (let li = lessonIdx; li < lessons.length; li++) {
      const lesson = lessons[li];
      const startCi = li === lessonIdx ? contentIdx + 1 : 0;
      for (let ci = startCi; ci < lesson.contents.length; ci++) {
        if (lesson.status !== "Locked") {
          if (skipQuiz && lesson.contents[ci].type === "quiz") continue;
          return { item: lesson.contents[ci], lessonIdx: li, contentIdx: ci };
        }
      }
    }
    return null;
  };

  /** For group sessions, mark all quiz items as complete (since they're skipped) */
  const markAllQuizzesComplete = () => {
    setCourseState((prev) => {
      const updated = JSON.parse(JSON.stringify(prev)) as Record<number, CourseData>;
      const c = updated[Number(id)];
      for (const lesson of c.lessons) {
        for (const content of lesson.contents) {
          if (content.type === "quiz" && !content.completed) {
            content.completed = true;
          }
        }
        const completedCount = lesson.contents.filter((ci) => ci.completed).length;
        lesson.progress = Math.round((completedCount / lesson.contents.length) * 100);
        if (lesson.progress === 100) lesson.status = "Completed";
      }
      const totalItems = c.lessons.reduce((s, l) => s + l.contents.length, 0);
      const doneItems = c.lessons.reduce((s, l) => s + l.contents.filter((ci) => ci.completed).length, 0);
      c.progress = Math.round((doneItems / totalItems) * 100);
      c.completedLessons = c.lessons.filter((l) => l.status === "Completed").length;
      return updated;
    });
  };

  const handleVideoComplete = () => {
    if (!activeContent) return;
    const { lessonIdx, contentIdx } = activeContent;
    markContentComplete(lessonIdx, contentIdx);
    const skipQuiz = isGroupSession && isGroupTrainingCourse;
    const next = getNextContent(lessonIdx, contentIdx, course.lessons, skipQuiz);
    if (next) {
      setActiveContent({ type: next.item.type, title: next.item.title, lessonIdx: next.lessonIdx, contentIdx: next.contentIdx });
    } else {
      setActiveContent(null);
      if (skipQuiz) {
        markAllQuizzesComplete();
        setShowFeedback(true);
      }
    }
  };

  const getUpNextItems = () => {
    if (!activeContent) return [];
    const items: { title: string; type: "video" | "pdf" | "quiz"; duration: string; lessonTitle: string; lessonIdx: number; contentIdx: number }[] = [];
    let found = false;
    for (let li = 0; li < course.lessons.length; li++) {
      const lesson = course.lessons[li];
      if (lesson.status === "Locked" && li !== activeContent.lessonIdx) continue;
      for (let ci = 0; ci < lesson.contents.length; ci++) {
        if (li === activeContent.lessonIdx && ci === activeContent.contentIdx) {
          found = true;
          continue;
        }
        if (found && items.length < 3) {
          if (isGroupSession && isGroupTrainingCourse && lesson.contents[ci].type === "quiz") continue;
          items.push({ ...lesson.contents[ci], lessonTitle: lesson.title, lessonIdx: li, contentIdx: ci });
        }
      }
    }
    return items;
  };

  const handleUpNextClick = (upNextItems: ReturnType<typeof getUpNextItems>, idx: number) => {
    const item = upNextItems[idx];
    if (item) {
      setActiveContent({ type: item.type, title: item.title, lessonIdx: item.lessonIdx, contentIdx: item.contentIdx });
    }
  };

  const getContentDescription = () => {
    if (!activeContent) return "";
    const lesson = course.lessons[activeContent.lessonIdx];
    return `Part of "${lesson.title}" · ${course.title} by ${course.instructor}`;
  };

  const handlePdfComplete = () => {
    if (!activeContent) return;
    const { lessonIdx, contentIdx } = activeContent;
    markContentComplete(lessonIdx, contentIdx);
    const skipQuiz = isGroupSession && isGroupTrainingCourse;
    const next = getNextContent(lessonIdx, contentIdx, course.lessons, skipQuiz);
    if (next) {
      setActiveContent({ type: next.item.type, title: next.item.title, lessonIdx: next.lessonIdx, contentIdx: next.contentIdx });
    } else {
      setActiveContent(null);
      if (skipQuiz) {
        markAllQuizzesComplete();
        setShowFeedback(true);
      }
    }
  };

  const handleQuizComplete = (result: QuizResult) => {
    if (!activeContent) return;
    const { lessonIdx, contentIdx } = activeContent;
    setLastQuizResult(result);
    markContentComplete(lessonIdx, contentIdx);

    const next = getNextContent(lessonIdx, contentIdx, course.lessons);
    if ((result as any).viewAnswers) {
      // User clicked "View Answers" - close quiz, show answers full screen
      setActiveContent(null);
      setShowCongratsScreen(true);
      setShowAnswersPopup(true);
    } else if ((result as any).skippedFeedback) {
      // User skipped feedback on non-mandatory course — save state and go back to course overview
      setFeedbackSkipped(true);
      localStorage.setItem(`seaverse_feedback_skipped_${id}`, "true");
      setActiveContent(null);
      setShowCongratsScreen(false);
      setActiveContent(null);
      setShowCongratsScreen(false);
    } else if (next) {
      setActiveContent({ type: next.item.type, title: next.item.title, lessonIdx: next.lessonIdx, contentIdx: next.contentIdx });
    } else {
      // Last content item — show congrats screen
      setActiveContent(null);
      setShowCongratsScreen(true);
    }
  };

  const isGroupTrainingCourse = Number(id) === 1 || Number(id) === 2 || Number(id) === 4;
  const hasProgress = localStorage.getItem("seaverse_has_progress") === "true";
  const effectiveProgress = hasProgress ? course.progress : 0;
  const buttonLabel = effectiveProgress === 100 ? "Revisit" : effectiveProgress > 0 ? "Resume Course" : "Start Course";

  const handlePrimaryAction = () => {
    localStorage.setItem("seaverse_has_progress", "true");
    // Courses 1 (STCW), 2 (Fire Prevention), and 4 (ECDIS Operations) trigger group training flow
    if (Number(id) === 1 || Number(id) === 2 || Number(id) === 4) {
      setShowGroupTraining(true);
      return;
    }
    for (let li = 0; li < course.lessons.length; li++) {
      const lesson = course.lessons[li];
      if (lesson.status === "Locked") continue;
      for (let ci = 0; ci < lesson.contents.length; ci++) {
        if (!lesson.contents[ci].completed) {
          const item = lesson.contents[ci];
          setActiveContent({ type: item.type, title: item.title, lessonIdx: li, contentIdx: ci });
          return;
        }
      }
    }
    const firstLesson = course.lessons[0];
    if (firstLesson && firstLesson.contents.length > 0) {
      const item = firstLesson.contents[0];
      setActiveContent({ type: item.type, title: item.title, lessonIdx: 0, contentIdx: 0 });
    }
  };

  // Group Training Flow for course 3
  if (showGroupTraining) {
    const startCourseContent = () => {
      setShowGroupTraining(false);
      for (let li = 0; li < course.lessons.length; li++) {
        const lesson = course.lessons[li];
        if (lesson.status === "Locked") continue;
        for (let ci = 0; ci < lesson.contents.length; ci++) {
          if (!lesson.contents[ci].completed) {
            const item = lesson.contents[ci];
            setActiveContent({ type: item.type, title: item.title, lessonIdx: li, contentIdx: ci });
            return;
          }
        }
      }
      const firstLesson = course.lessons[0];
      if (firstLesson && firstLesson.contents.length > 0) {
        const item = firstLesson.contents[0];
        setActiveContent({ type: item.type, title: item.title, lessonIdx: 0, contentIdx: 0 });
      }
    };

    return (
      <GroupTrainingFlow
        onClose={() => setShowGroupTraining(false)}
        onStartIndividual={() => { setIsGroupSession(false); startCourseContent(); }}
        onStartGroup={() => { setIsGroupSession(true); startCourseContent(); }}
      />
    );
  }

  // --- Overlays ---
  // Show group training congratulations popup (after attendance finalized)
  if (showGroupCongrats) {
    return (
      <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center px-5">
        <div className="bg-card rounded-3xl p-8 w-full max-w-sm text-center shadow-2xl">
          {/* Stars */}
          <div className="flex items-end justify-center gap-2 mb-1">
            <Star className="w-8 h-8 text-warning" strokeWidth={1.5} />
            <Star className="w-11 h-11 text-warning fill-warning mb-0.5" strokeWidth={1.5} />
            <Star className="w-8 h-8 text-warning" strokeWidth={1.5} />
          </div>
          {/* Confetti lines */}
          <div className="flex items-center justify-center gap-1 mb-4 opacity-60">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="w-px bg-warning rounded-full"
                style={{ height: `${14 + (i % 3) * 6}px`, transform: `rotate(${-15 + i * 6}deg)` }}
              />
            ))}
          </div>

          <h2 className="text-xl font-bold text-foreground mb-2">Congratulations!!!</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Your dedication and hard work have paid off! Download your certificate and celebrate your achievement.
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                toast({ title: "Download Success", description: `${course?.title ?? "Certificate"} downloaded successfully.` });
                setShowGroupCongrats(false);
                navigate("/");
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Certificate
            </button>
            <button
              onClick={() => {
                setShowGroupCongrats(false);
                navigate("/");
              }}
              className="w-full py-3.5 border border-border text-foreground rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show attendance review (group training only, after feedback)
  if (showAttendanceReview) {
    return (
      <AttendanceReviewFlow
        onCancel={() => { setShowAttendanceReview(false); }}
        onFinalize={() => {
          setShowAttendanceReview(false);
          setShowGroupCongrats(true);
        }}
      />
    );
  }

  if (showFeedback) {
    return (
      <FeedbackModal
        onClose={() => {
          setShowFeedback(false);
          setFeedbackDone(true);
          setFeedbackSkipped(false);
          localStorage.setItem(`seaverse_feedback_done_${id}`, "true");
          localStorage.removeItem(`seaverse_feedback_skipped_${id}`);
          if (isGroupSession) {
            setShowAttendanceReview(true);
          }
        }}
        isGroupTraining={isGroupSession}
      />
    );
  }

  // Show answers full screen (closing goes back to congrats screen)
  if (showAnswersPopup && lastQuizResult) {
    return (
      <AssessmentAnswersPopup
        result={lastQuizResult}
        onClose={() => setShowAnswersPopup(false)}
      />
    );
  }

  // Show congrats screen (quiz finished state)
  if (showCongratsScreen && lastQuizResult) {
    return (
      <QuizInterface
        title=""
        onClose={() => setShowCongratsScreen(false)}
        onComplete={(result) => {
          setShowCongratsScreen(false);
          if ((result as any).viewAnswers) {
            setShowAnswersPopup(true);
          } else if ((result as any).skippedFeedback) {
            // Non-mandatory: user skipped, save state
            setFeedbackSkipped(true);
            localStorage.setItem(`seaverse_feedback_skipped_${id}`, "true");
          } else {
            setShowFeedback(true);
          }
        }}
        initialFinished
        cachedResult={lastQuizResult}
        feedbackMandatory={course.feedbackMandatory}
      />
    );
  }

  if (activeContent?.type === "video") {
    const upNextItems = getUpNextItems();
    return (
      <VideoPlayer
        title={activeContent.title}
        description={getContentDescription()}
        onClose={() => setActiveContent(null)}
        onComplete={handleVideoComplete}
        upNext={upNextItems}
        onUpNextClick={(idx) => handleUpNextClick(upNextItems, idx)}
      />
    );
  }
  if (activeContent?.type === "pdf") {
    return <PdfViewer title={activeContent.title} onClose={() => setActiveContent(null)} onComplete={handlePdfComplete} isGroupTraining={isGroupTrainingCourse} />;
  }
  if (activeContent?.type === "quiz") {
    return (
      <QuizInterface title={activeContent.title} onClose={() => setActiveContent(null)} onComplete={handleQuizComplete} feedbackMandatory={course.feedbackMandatory} />
    );
  }

  return (
    <div className="min-h-screen bg-background pb-10">

      <div className="relative h-56 overflow-hidden">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <button onClick={() => navigate("/")} className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-5 right-5">
          <h1 className="text-xl font-bold text-primary-foreground leading-tight">{course.title}</h1>
          <p className="text-xs text-primary-foreground/70 mt-0.5">{course.description.slice(0, 50)}...</p>
          <div className="flex items-center gap-1 mt-1">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} className={`w-4 h-4 ${s <= 4 ? "text-warning fill-warning" : "text-primary-foreground/40"}`} strokeWidth={1.5} />
            ))}
            <span className="text-xs text-primary-foreground/70 ml-1">4.0</span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5">
        {/* Stats Row */}
        <div className="flex items-center justify-between py-4 border-b border-border text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
          <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" />{course.lessonsCount} lessons</span>
          <span className="flex items-center gap-1.5"><BadgeCheck className="w-3.5 h-3.5" />Certificate</span>
        </div>

        {/* Progress */}
        <div className="py-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${effectiveProgress}%` }} />
            </div>
            <span className="text-sm font-semibold text-primary ml-3">{effectiveProgress}%</span>
          </div>
        </div>

        {/* CTA */}
        {isGroupTrainingCourse ? (
          <div className="flex items-center gap-2.5 mb-5">
            <button
              onClick={handlePrimaryAction}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Play className="w-4 h-4" />
              {buttonLabel}
            </button>
            <button
              onClick={() => {
                if (downloadState === "idle" && !isDownloaded) setShowDownloadPopup(true);
                else if (downloadState === "downloading") {
                  if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                  setDownloadState("paused");
                } else if (downloadState === "paused") {
                  setDownloadState("downloading");
                  downloadTimerRef.current = setInterval(() => {
                    setDownloadProgress((prev) => {
                      if (prev >= 100) {
                        if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                        setDownloadState("downloaded");
                        return 100;
                      }
                      return prev + 2;
                    });
                  }, 200);
                }
              }}
              disabled={downloadState === "downloaded" || isDownloaded}
              className={`flex-1 flex items-center justify-center gap-2 rounded-xl border border-border py-3.5 font-semibold text-sm transition-colors ${
                isDownloaded ? "opacity-60 cursor-not-allowed text-primary" : "hover:bg-muted text-foreground"
              }`}
            >
              {isDownloaded ? <CheckCircle className="w-4 h-4 text-primary" /> :
               downloadState === "downloading" ? <Loader2 className="w-4 h-4 animate-spin" /> :
               downloadState === "paused" ? <Play className="w-4 h-4" /> :
               <Download className="w-4 h-4" />}
              {isDownloaded ? "Downloaded" :
               downloadState === "downloading" ? `Downloading ${downloadProgress}%` :
               downloadState === "paused" ? "Resume" :
               "Offline"}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 mb-5">
            <button
              onClick={handlePrimaryAction}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Play className="w-4 h-4" />
              {buttonLabel}
            </button>
            <button
              onClick={() => {
                if (downloadState === "idle" && !isDownloaded) setShowDownloadPopup(true);
                else if (downloadState === "downloading") {
                  if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                  setDownloadState("paused");
                } else if (downloadState === "paused") {
                  setDownloadState("downloading");
                  downloadTimerRef.current = setInterval(() => {
                    setDownloadProgress((prev) => {
                      if (prev >= 100) {
                        if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                        setDownloadState("downloaded");
                        return 100;
                      }
                      return prev + 2;
                    });
                  }, 200);
                }
              }}
              disabled={isDownloaded}
              className={`w-12 h-12 rounded-xl border border-border flex items-center justify-center transition-colors ${
                isDownloaded ? "opacity-60 cursor-not-allowed" : "hover:bg-muted"
              }`}
            >
              {isDownloaded ? <CheckCircle className="w-5 h-5 text-primary" /> :
               downloadState === "downloading" ? <Loader2 className="w-5 h-5 text-foreground animate-spin" /> :
               downloadState === "paused" ? <Play className="w-5 h-5 text-foreground" /> :
               <Download className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        )}

        {/* Feedback reminder banner — shown when feedback was skipped */}
        {feedbackSkipped && !feedbackDone && (
          <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-accent via-accent/60 to-background px-5 py-4 mb-5 shadow-sm">
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-primary/5" />
            <div className="absolute -right-2 -bottom-4 w-16 h-16 rounded-full bg-primary/5" />
            <div className="relative flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Star className="w-4.5 h-4.5 text-primary" strokeWidth={2} />
                </div>
                <p className="text-sm text-foreground leading-snug font-medium">
                  How was this course? Your feedback helps us do better.
                </p>
              </div>
              <button
                onClick={() => setShowFeedback(true)}
                className="flex-shrink-0 rounded-xl border-2 border-primary bg-primary/5 px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              >
                Share Feedback
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-border mb-5">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex-1 pb-3 text-sm font-medium text-center transition-colors ${activeTab === "overview" ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("lessons")}
            className={`flex-1 pb-3 text-sm font-medium text-center transition-colors ${activeTab === "lessons" ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}
          >
            Lessons
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">About this course</h3>
            <div className="text-sm text-muted-foreground leading-relaxed mb-6">
              <p className="whitespace-pre-line">
                {expandedDescriptions["overview"] || course.description.length <= 150
                  ? course.description
                  : `${course.description.slice(0, 150)}...`}
              </p>
              {course.description.length > 150 && (
                <button
                  onClick={() => setExpandedDescriptions(prev => ({ ...prev, overview: !prev["overview"] }))}
                  className="text-xs text-primary font-medium mt-1 hover:underline"
                >
                  {expandedDescriptions["overview"] ? "Show less" : "Read more"}
                </button>
              )}
            </div>
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">Instructor</h3>
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{course.instructor}</p>
                <p className="text-xs text-muted-foreground">{course.instructorRole}</p>
              </div>
            </div>

            {/* Categories */}
            {course.categories && course.categories.length > 0 && (
              <div className="mt-5 pt-5 border-t border-border">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm font-bold text-foreground mr-1">Category :</span>
                  {course.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1.5 rounded-full border border-border bg-muted/50 text-xs font-medium text-muted-foreground"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            )}


            {/* Comments section */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
                  Comments <span className="text-muted-foreground font-normal normal-case">(56)</span>
                </h3>
                <button onClick={() => navigate(`/course/${id}/comments`)} className="text-xs font-medium text-primary">View all</button>
              </div>
              <div className="flex flex-col gap-0">
                {[
                  { name: "John", date: "Oct 15, 2025", text: "The course offered a wealth of knowledge and kept my attention throughout. I found the explanations to be straightforward and the real-world examples particularly helpful." },
                  { name: "Alex", date: "Nov 5, 2025", text: "I found the course to be both enlightening and enjoyable. The clarity of the explanations and the relevant examples made the learning experience very effective." },
                ].map((c, i, arr) => (
                  <div key={c.name} className={`py-4 ${i < arr.length - 1 ? "border-b border-border" : ""}`}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-bold text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.date}</p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Lessons Tab */}
        {activeTab === "lessons" && (
          <div className="flex flex-col gap-3">
            {course.lessons.map((lesson, idx) => {
              const isExpanded = expandedLesson === idx;
              const isLocked = lesson.status === "Locked";
              return (
                <div key={idx} className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedLesson(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="text-left flex-1 min-w-0">
                      <h4 className={`text-sm font-semibold leading-tight ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
                        {idx + 1}. {lesson.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-xs font-medium ${lesson.status === "Completed" ? "text-primary" : "text-muted-foreground"}`}>
                          {lesson.status === "Completed" ? "Completed" : "Progress"}
                        </span>
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${lesson.progress}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{lesson.progress}%</span>
                        {isLocked && <Lock className="w-3 h-3 text-muted-foreground" />}
                      </div>
                    </div>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border">
                      {/* Lesson Description */}
                      {lesson.description && (
                        <div className="px-4 py-3 bg-muted/20">
                          <p className="text-xs text-muted-foreground whitespace-pre-line leading-relaxed">
                            {expandedDescriptions[idx] || lesson.description.length <= 150
                              ? lesson.description
                              : `${lesson.description.slice(0, 150)}...`}
                          </p>
                          {lesson.description.length > 150 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedDescriptions(prev => ({ ...prev, [idx]: !prev[idx] }));
                              }}
                              className="text-xs text-primary font-medium mt-1 hover:underline"
                            >
                              {expandedDescriptions[idx] ? "Show less" : "Read more"}
                            </button>
                          )}
                        </div>
                      )}
                      {lesson.contents.map((item, cIdx) => {
                        const TypeIcon = contentTypeIcon[item.type];
                        return (
                          <div
                            key={cIdx}
                            onClick={() => handleContentClick(idx, cIdx)}
                            className={`flex items-center gap-3.5 px-4 py-3 transition-colors ${
                              isLocked ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/30 cursor-pointer"
                            }`}
                          >
                            <TypeIcon className={`w-5 h-5 flex-shrink-0 ${item.completed ? "text-primary" : "text-muted-foreground"}`} />
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm ${item.completed ? "text-foreground" : "text-muted-foreground"}`}>{item.title}</p>
                              <p className="text-xs text-muted-foreground">{item.duration}</p>
                            </div>
                            {item.completed && <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Start Over Confirmation Dialog */}
      {showStartOverDialog && (
        <>
          <div className="fixed inset-0 z-[60] bg-black/40" onClick={() => setShowStartOverDialog(false)} />
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-8">
            <div className="bg-background rounded-2xl shadow-2xl w-full max-w-[340px] p-6 relative text-center">
              <button onClick={() => setShowStartOverDialog(false)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-7 h-7 text-primary" />
              </div>
              <p className="text-base font-semibold text-foreground mb-6">
                You're about to start a new session. Previous progress will be lost. Would you like to continue?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowStartOverDialog(false)}
                  className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  No
                </button>
                <button
                  onClick={() => { setShowStartOverDialog(false); handlePrimaryAction(); }}
                  className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {showDownloadPopup && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm text-center shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
              <Download className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-4">Current settings</h3>
            <p className="text-sm font-semibold text-foreground mb-2">Language: English</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Please choose your preferred language in Settings before downloading your first course. Once you set it, all future downloads will automatically be in the same language.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              To change language go to<br />
              <span className="font-bold text-foreground">Settings &gt; Offline Settings</span>
            </p>
            <button
              onClick={() => {
                setShowDownloadPopup(false);
                setDownloadState("downloading");
                setDownloadProgress(0);
                if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                downloadTimerRef.current = setInterval(() => {
                  setDownloadProgress((prev) => {
                    if (prev >= 100) {
                      if (downloadTimerRef.current) clearInterval(downloadTimerRef.current);
                      setDownloadState("downloaded");
                      return 100;
                    }
                    return prev + 2;
                  });
                }, 200);
              }}
              className="w-full py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;
