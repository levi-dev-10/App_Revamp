import { useState } from "react";
import { ArrowLeft, ChevronDown, Search, Users, X, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface GroupTrainingFlowProps {
  onClose: () => void;
  onStartIndividual: () => void;
  onStartGroup: () => void;
}

// Mock data
const groups = ["Second Officer", "Chief Officer", "Master"];

interface Person {
  id: number;
  name: string;
  empId: string;
  role: string;
  email: string;
  status: "Not Started" | "Completed" | "In Progress";
}

const mockPeople: Person[] = [
  { id: 1, name: "Jessica Martinez", empId: "ARS39211", role: "Second officer", email: "jessica.m@company.com", status: "Not Started" },
  { id: 2, name: "Michael Chen", empId: "ARS39212", role: "First officer", email: "michael.c@company.com", status: "Not Started" },
  { id: 3, name: "Aisha Patel", empId: "ARS39213", role: "Flight attendant", email: "aisha.p@company.com", status: "Completed" },
  { id: 4, name: "Alen Stanley", empId: "ARS39213", role: "Flight attendant", email: "alen.s@company.com", status: "Completed" },
];

type Step = "choose" | "setup" | "attendees";

const GroupTrainingFlow = ({ onClose, onStartIndividual, onStartGroup }: GroupTrainingFlowProps) => {
  const [step, setStep] = useState<Step>("choose");
  const [selectedOption, setSelectedOption] = useState<"individual" | "group" | null>(null);

  // Setup state
  const [selectedGroup, setSelectedGroup] = useState("");
  const [groupDropdownOpen, setGroupDropdownOpen] = useState(false);
  const [otherFacilitator, setOtherFacilitator] = useState(false);
  const [facilitatorName, setFacilitatorName] = useState("");
  const [facilitatorDesignation, setFacilitatorDesignation] = useState("");
  const [facilitatorEmail, setFacilitatorEmail] = useState("");
  const [facilitatorSearch, setFacilitatorSearch] = useState("");
  const [selectedFacilitator, setSelectedFacilitator] = useState<Person | null>(null);
  const [manualFacilitator, setManualFacilitator] = useState<{ name: string; designation: string; email: string } | null>(null);

  // Attendees state
  const [attendeeSearch, setAttendeeSearch] = useState("");
  const [selectedAttendees, setSelectedAttendees] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const filteredFacilitators = mockPeople.filter(
    (p) => p.name.toLowerCase().includes(facilitatorSearch.toLowerCase()) || p.email.toLowerCase().includes(facilitatorSearch.toLowerCase())
  );

  const filteredAttendees = mockPeople.filter(
    (p) => p.name.toLowerCase().includes(attendeeSearch.toLowerCase()) || p.email.toLowerCase().includes(attendeeSearch.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedAttendees([]);
      setSelectAll(false);
    } else {
      setSelectedAttendees(filteredAttendees.map((p) => p.id));
      setSelectAll(true);
    }
  };

  const toggleAttendee = (id: number) => {
    setSelectedAttendees((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleTakeCourse = () => {
    if (selectedOption === "individual") {
      onStartIndividual();
    } else if (selectedOption === "group") {
      setStep("setup");
    }
  };

  const statusColor = (status: string) => {
    if (status === "Completed") return "text-primary";
    if (status === "Not Started") return "text-muted-foreground";
    return "text-warning";
  };

  const statusBorder = (status: string) => {
    if (status === "Completed") return "border-primary";
    return "border-muted-foreground";
  };

  // Step 1: Choose mode dialog
  if (step === "choose") {
    return (
      <>
        <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose} />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl shadow-2xl w-full max-w-[420px] p-6 relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-foreground text-center mb-1">How would you like to take this course?</h2>
            <p className="text-sm text-muted-foreground text-center mb-6">Choose the option that works best for you to get started.</p>

            <div className="flex flex-col gap-3 mb-6">
              <button
                onClick={() => setSelectedOption("individual")}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors text-left ${
                  selectedOption === "individual" ? "border-primary bg-primary/5" : "border-border bg-background hover:border-muted-foreground/30"
                }`}
              >
                <Users className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Individual Learner</p>
                  <p className="text-xs text-muted-foreground">I want to learn on my own, at my own pace.</p>
                </div>
              </button>
              <button
                onClick={() => setSelectedOption("group")}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors text-left ${
                  selectedOption === "group" ? "border-primary bg-primary/5" : "border-border bg-background hover:border-muted-foreground/30"
                }`}
              >
                <Users className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Conduct Group Training</p>
                  <p className="text-xs text-muted-foreground">I want to conduct training session with other learners.</p>
                </div>
              </button>
            </div>

            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
                Cancel
              </button>
              <button
                onClick={handleTakeCourse}
                disabled={!selectedOption}
                className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                Take Course
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Step 2: Setup group session (full screen)
  if (step === "setup") {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border flex-shrink-0">
          <button onClick={() => setStep("choose")} className="text-foreground hover:text-muted-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <h1 className="text-xl font-bold text-foreground mb-1">Set Up Your Group Session</h1>
          <p className="text-sm text-muted-foreground mb-6">Please make sure to select only the attending candidates.</p>

          <p className="text-sm font-medium text-foreground mb-2">Choose the group of learners for this session:</p>

          {/* Group dropdown */}
          <div className="relative mb-6">
            <button
              onClick={() => setGroupDropdownOpen(!groupDropdownOpen)}
              className="w-full flex items-center justify-between h-11 px-4 rounded-lg border border-border bg-background text-sm text-foreground"
            >
              <span className={selectedGroup ? "text-foreground" : "text-muted-foreground"}>
                {selectedGroup || "Select a group"}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
            {groupDropdownOpen && (
              <div className="absolute top-12 left-0 right-0 bg-background border border-border rounded-lg shadow-lg z-10">
                {groups.map((g) => (
                  <button
                    key={g}
                    onClick={() => { setSelectedGroup(g); setGroupDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      selectedGroup === g ? "font-semibold text-foreground bg-muted" : "text-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedGroup && (
            <>
              <h3 className="text-base font-bold text-foreground mb-2">Add Facilitator</h3>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-primary font-medium">Not listed? Add manually</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Other</span>
                  <Switch checked={otherFacilitator} onCheckedChange={setOtherFacilitator} />
                </div>
              </div>

              {otherFacilitator ? (
                <>
                  {!manualFacilitator ? (
                    <div className="flex flex-col gap-3 mb-6">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={facilitatorName}
                        onChange={(e) => setFacilitatorName(e.target.value)}
                        className="h-11 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        placeholder="Designation"
                        value={facilitatorDesignation}
                        onChange={(e) => setFacilitatorDesignation(e.target.value)}
                        className="h-11 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={facilitatorEmail}
                        onChange={(e) => setFacilitatorEmail(e.target.value)}
                        className="h-11 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        onClick={() => {
                          if (facilitatorName && facilitatorEmail) {
                            setManualFacilitator({ name: facilitatorName, designation: facilitatorDesignation, email: facilitatorEmail });
                          }
                        }}
                        disabled={!facilitatorName || !facilitatorEmail}
                        className="h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
                      >
                        Add Facilitator
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 rounded-xl border border-primary bg-primary/5 mb-6">
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{manualFacilitator.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{manualFacilitator.designation} • {manualFacilitator.email}</p>
                        </div>
                      </div>
                      <button onClick={() => { setManualFacilitator(null); }} className="text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {!selectedFacilitator ? (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 h-11 px-4 rounded-lg border border-border bg-background mb-3">
                        <Search className="w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search facilitator name, email & employee"
                          value={facilitatorSearch}
                          onChange={(e) => setFacilitatorSearch(e.target.value)}
                          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                        {filteredFacilitators.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setSelectedFacilitator(p)}
                            className="flex items-start gap-3 p-4 rounded-xl border-2 border-border hover:border-primary/30 transition-colors text-left"
                          >
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                selectedFacilitator?.id === p.id ? "bg-primary border-primary" : "border-muted-foreground"
                              }`}
                            >
                              {selectedFacilitator?.id === p.id && <Check className="w-3 h-3 text-primary-foreground" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-0.5">
                                <p className="text-sm font-semibold text-foreground">{p.name}</p>
                                <span className={`text-xs font-medium flex items-center gap-1 ${statusColor(p.status)}`}>
                                  <span className={`w-3 h-3 rounded-full border ${statusBorder(p.status)} flex items-center justify-center`}>
                                    {p.status === "Completed" && <Check className="w-2 h-2" />}
                                  </span>
                                  {p.status}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground">• {p.empId} • {p.role}</p>
                              <p className="text-xs text-muted-foreground">{p.email}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 rounded-xl border border-primary bg-primary/5 mb-6">
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{selectedFacilitator.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{selectedFacilitator.empId} • {selectedFacilitator.role} • {selectedFacilitator.email}</p>
                        </div>
                      </div>
                      <button onClick={() => setSelectedFacilitator(null)} className="text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Add Attendees - inline on setup page */}
              <h3 className="text-base font-bold text-foreground mb-3 mt-2">Add Attendees</h3>

              <div className="flex items-center gap-2 h-11 px-4 rounded-lg border border-border bg-background mb-4">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search attendees name, email & employee"
                  value={attendeeSearch}
                  onChange={(e) => setAttendeeSearch(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    onClick={handleSelectAll}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                      selectAll ? "bg-primary border-primary" : "border-muted-foreground"
                    }`}
                  >
                    {selectAll && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                  <span className="text-sm font-semibold text-foreground">Select All</span>
                </label>
                <span className="text-sm text-muted-foreground">Total Attendees Selected: {selectedAttendees.length}/20</span>
              </div>

              <div className="flex flex-col gap-3">
                {filteredAttendees.map((p) => {
                  const isSelected = selectedAttendees.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => toggleAttendee(p.id)}
                      className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors text-left ${
                        isSelected ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected ? "bg-primary border-primary" : "border-muted-foreground"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-sm font-semibold text-foreground">{p.name}</p>
                          <span className={`text-xs font-medium flex items-center gap-1 ${statusColor(p.status)}`}>
                            <span className={`w-3.5 h-3.5 rounded-full border ${statusBorder(p.status)} flex items-center justify-center`}>
                              {p.status === "Completed" && <Check className="w-2 h-2" />}
                            </span>
                            {p.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">• {p.empId}</p>
                        <p className="text-xs text-muted-foreground">• {p.role}</p>
                        <p className="text-xs text-muted-foreground">{p.email}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border flex gap-3">
          <button onClick={() => setStep("choose")} className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
            Cancel
          </button>
          <button
            onClick={onStartGroup}
            disabled={!selectedGroup || selectedAttendees.length === 0}
            className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            Start Group Training
          </button>
        </div>
      </div>
    );
  }

  // Step 3: Add Attendees (full screen)
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border flex-shrink-0">
        <button onClick={() => setStep("setup")} className="text-foreground hover:text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <h1 className="text-lg font-bold text-foreground mb-4">Add Attendees</h1>

        <div className="flex items-center gap-2 h-11 px-4 rounded-lg border border-border bg-background mb-4">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search attendees name, email & employee"
            value={attendeeSearch}
            onChange={(e) => setAttendeeSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={handleSelectAll}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                selectAll ? "bg-primary border-primary" : "border-muted-foreground"
              }`}
            >
              {selectAll && <Check className="w-3 h-3 text-primary-foreground" />}
            </div>
            <span className="text-sm font-semibold text-foreground">Select All</span>
          </label>
          <span className="text-sm text-muted-foreground">Total Attendees Selected: {selectedAttendees.length}/20</span>
        </div>

        <div className="flex flex-col gap-3">
          {filteredAttendees.map((p) => {
            const isSelected = selectedAttendees.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => toggleAttendee(p.id)}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors text-left ${
                  isSelected ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isSelected ? "bg-primary border-primary" : "border-muted-foreground"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-foreground">{p.name}</p>
                    <span className={`text-xs font-medium flex items-center gap-1 ${statusColor(p.status)}`}>
                      <span className={`w-3.5 h-3.5 rounded-full border ${statusBorder(p.status)} flex items-center justify-center`}>
                        {p.status === "Completed" && <Check className="w-2 h-2" />}
                      </span>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">• {p.empId}</p>
                  <p className="text-xs text-muted-foreground">• {p.role}</p>
                  <p className="text-xs text-muted-foreground">{p.email}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border flex gap-3">
        <button onClick={() => setStep("setup")} className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
          Cancel
        </button>
        <button
          onClick={onStartGroup}
          disabled={selectedAttendees.length === 0}
          className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          Start Group Training
        </button>
      </div>
    </div>
  );
};

export default GroupTrainingFlow;
