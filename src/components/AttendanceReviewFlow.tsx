import { useState } from "react";
import { ArrowLeft, Check, Camera } from "lucide-react";

interface Person {
  id: number;
  name: string;
  empId: string;
  role: string;
  email: string;
  status: "Not Started" | "In Progress" | "Completed";
}

const mockAttendees: Person[] = [
  { id: 1, name: "Jessica Martinez", empId: "ARS39211", role: "Second officer", email: "jessica.m@company.com", status: "Not Started" },
  { id: 2, name: "Michael Chen", empId: "ARS39212", role: "First officer", email: "michael.c@company.com", status: "In Progress" },
  { id: 3, name: "Aisha Patel", empId: "ARS39213", role: "Flight attendant", email: "aisha.p@company.com", status: "Completed" },
  { id: 4, name: "Alen Stanley", empId: "ARS39213", role: "Flight attendant", email: "alenstanley.p@company.com", status: "Completed" },
];

interface AttendanceReviewFlowProps {
  onCancel: () => void;
  onFinalize: () => void;
}

const statusColor = (status: string) => {
  if (status === "Completed") return "text-primary";
  if (status === "In Progress") return "text-warning";
  return "text-muted-foreground";
};

const statusDotBg = (status: string) => {
  if (status === "Completed") return "bg-primary";
  if (status === "In Progress") return "bg-warning";
  return "bg-muted-foreground";
};

const AttendanceReviewFlow = ({ onCancel, onFinalize }: AttendanceReviewFlowProps) => {
  const [step, setStep] = useState<"review" | "photo">("review");
  const [selectedIds, setSelectedIds] = useState<number[]>(mockAttendees.map((a) => a.id));
  const [photoTaken, setPhotoTaken] = useState(false);

  const toggleAttendee = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Screen 1: Review Attendance
  if (step === "review") {
    return (
      <div className="fixed inset-0 z-[60] bg-background flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border flex-shrink-0">
          <button onClick={onCancel} className="text-foreground hover:text-muted-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <h1 className="text-xl font-bold text-foreground mb-1">
            Review Attendance & Capture Session Photo
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            Please make sure to select only the attending candidates.
          </p>

          {/* Attendance Review header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold text-foreground">Attendance Review</span>
            <span className="text-sm text-muted-foreground">
              Total Attendees Selected: {selectedIds.length}/{mockAttendees.length}
            </span>
          </div>

          {/* Attendee cards */}
          <div className="flex flex-col gap-3">
            {mockAttendees.map((p) => {
              const isSelected = selectedIds.includes(p.id);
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
                      <span className={`text-xs font-medium flex items-center gap-1.5 ${statusColor(p.status)}`}>
                        <span className={`w-2 h-2 rounded-full ${statusDotBg(p.status)}`} />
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
          <button
            onClick={onCancel}
            className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => setStep("photo")}
            disabled={selectedIds.length === 0}
            className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // Screen 2: Capture Session Photo
  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border flex-shrink-0">
        <button onClick={() => setStep("review")} className="text-foreground hover:text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <h1 className="text-xl font-bold text-foreground mb-1">
          Review Attendance & Capture Session Photo
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          Please make sure to select only the attending candidates.
        </p>

        {/* Attendance summary */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-sm font-bold text-foreground">Attendance Review</span>
            <p className="text-xs text-muted-foreground">({selectedIds.length} Attendees)</p>
          </div>
          <button
            onClick={() => setStep("review")}
            className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Edit Attendance
          </button>
        </div>

        {/* Session Photo */}
        <div className="mb-6">
          <p className="text-sm font-bold text-foreground mb-3">
            Session Photo <span className="text-destructive">*</span>
          </p>
          <button
            onClick={() => setPhotoTaken(true)}
            className={`w-full h-48 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors ${
              photoTaken
                ? "border-primary bg-primary/5"
                : "border-border hover:border-muted-foreground"
            }`}
          >
            {photoTaken ? (
              <>
                <Check className="w-10 h-10 text-primary" />
                <span className="text-sm font-medium text-primary">Photo Captured</span>
              </>
            ) : (
              <>
                <Camera className="w-10 h-10 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Take Photo</span>
                <span className="text-xs text-muted-foreground">Live camera only</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onFinalize}
          disabled={!photoTaken}
          className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          Finalize Attendance
        </button>
      </div>
    </div>
  );
};

export default AttendanceReviewFlow;
