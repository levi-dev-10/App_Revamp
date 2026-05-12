import { ArrowLeft, Download } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const certificatesData: Record<string, { name: string; expires: string; issued: string; description: string; topics: string[] }> = {
  "stcw-basic-safety": {
    name: "STCW Basic Safety",
    expires: "Nov 15, 2029",
    issued: "Nov 15, 2024",
    description: "The objective of the course was to familiarize the participants with the essential knowledge, understanding, and proficiencies necessary for safe and effective maritime operations.",
    topics: [
      "Personal Survival Techniques: Understanding life-saving appliances, survival craft operations, and actions to take in emergency situations at sea.",
      "Fire Prevention and Firefighting: Knowledge of fire safety, use of firefighting equipment, and procedures for responding to fire emergencies onboard.",
      "Elementary First Aid: Basic medical care skills including CPR, wound treatment, and emergency response procedures.",
      "Personal Safety and Social Responsibilities: Understanding shipboard safety procedures, pollution prevention, and effective communication protocols.",
    ],
  },
  "advanced-navigation": {
    name: "Advanced Navigation",
    expires: "Oct 20, 2029",
    issued: "Oct 20, 2024",
    description: "The objective of the course was to familiarize the participants with the essential knowledge, understanding, and proficiencies necessary for safe and effective maritime operations.",
    topics: [
      "Navigational Equipment and Techniques: Understanding modern navigation tools, chart plotting, GPS usage, and route planning.",
      "Emergency Procedures and Safety Protocols at Sea: Responding to distress situations, fire safety, abandon ship procedures, and first aid.",
      "International Maritime Regulations (COLREGs): Understanding collision avoidance rules, right of way, and navigational responsibilities to ensure compliance with international maritime laws.",
    ],
  },
  "medical-first-aid": {
    name: "Medical First Aid",
    expires: "Sep 5, 2029",
    issued: "Sep 5, 2024",
    description: "The objective of the course was to provide participants with the knowledge and skills to take immediate action upon encountering an accident or medical emergency onboard.",
    topics: [
      "Body Structure and Functions: Understanding human anatomy and physiology relevant to first aid treatment.",
      "Toxicological Hazards: Identifying and responding to poisoning, chemical exposure, and hazardous substance incidents.",
      "Examination of Casualties: Systematic assessment of injured or ill persons and determining appropriate treatment priorities.",
    ],
  },
  "fire-prevention": {
    name: "Fire Prevention & Firefighting",
    expires: "Aug 12, 2029",
    issued: "Aug 12, 2024",
    description: "The objective of the course was to train participants in advanced firefighting techniques and fire prevention strategies for maritime environments.",
    topics: [
      "Fire Chemistry and Behavior: Understanding fire triangle, classes of fire, and fire spread mechanisms onboard vessels.",
      "Firefighting Equipment: Proper use of portable extinguishers, fixed fire suppression systems, and breathing apparatus.",
      "Fire Prevention Strategies: Implementing safety protocols, conducting fire drills, and maintaining fire detection systems.",
    ],
  },
  "survival-craft": {
    name: "Survival Craft & Rescue",
    expires: "Jul 28, 2029",
    issued: "Jul 28, 2024",
    description: "The objective of the course was to prepare participants for emergency situations involving the use of survival craft and rescue boats.",
    topics: [
      "Survival Craft Operations: Launching, operating, and maintaining lifeboats and life rafts in emergency conditions.",
      "Rescue Boat Handling: Maneuvering rescue boats for recovery of persons from water and other emergency operations.",
      "Survival Techniques: Cold water survival, signaling for rescue, and managing survivors in survival craft.",
    ],
  },
  "maritime-security": {
    name: "Maritime Security Awareness",
    expires: "Jun 10, 2029",
    issued: "Jun 10, 2024",
    description: "The objective of the course was to provide awareness of maritime security threats and the measures to prevent security incidents.",
    topics: [
      "Security Threats: Identifying piracy, terrorism, smuggling, and other security risks in the maritime domain.",
      "ISPS Code: Understanding the International Ship and Port Facility Security Code and its implementation.",
      "Security Procedures: Implementing access control, surveillance, and emergency security response protocols.",
    ],
  },
};

const nameToSlug = (name: string) =>
  name.toLowerCase().replace(/[&]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

const CertificateDetail = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { slug } = useParams();
  const cert = slug ? certificatesData[slug] : null;

  if (!cert) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Certificate not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="max-w-2xl mx-auto px-5 pt-6 mb-2">
        <button onClick={() => navigate("/certificates")} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Certificate card */}
      <div className="max-w-2xl mx-auto px-5">
        <div className="rounded-2xl border border-border bg-card p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-lg font-bold tracking-wide text-foreground">seaverse</p>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
                <path d="M8 2l4 2 4-2" />
                <path d="M2 12h2M20 12h2M12 20v2M12 2v2" />
              </svg>
            </div>
          </div>

          {/* Certification text */}
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-1">This is to certify that</p>
            <p className="text-base font-semibold text-foreground underline underline-offset-4 mb-1">Captain OM Prakash</p>
            <p className="text-sm text-muted-foreground mb-4">Successfully completed</p>
            <h2 className="text-xl font-bold text-foreground">{cert.name} Course</h2>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cert.description}</p>

          <p className="text-sm text-muted-foreground mb-3">The course covered the following critical topics:</p>

          {/* Topics */}
          <div className="space-y-3 mb-8">
            {cert.topics.map((topic, i) => (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed">{topic}</p>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-border pt-4 flex items-end justify-between">
            <div>
              <p className="text-xs text-muted-foreground">support@seaverse.com</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Issued Date: {cert.issued}</p>
              <p className="text-xs text-muted-foreground">Expiring Date: {cert.expires}</p>
            </div>
          </div>
        </div>

        {/* Download button */}
        <button
          onClick={() => toast({ title: "Download Success", description: `${cert.name} downloaded successfully.` })}
          className="w-full mt-6 mb-8 flex items-center justify-center gap-2 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-base"
        >
          <Download className="w-5 h-5" />
          Download
        </button>
      </div>
    </div>
  );
};

export { nameToSlug };
export default CertificateDetail;
