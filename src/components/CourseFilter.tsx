import { useState } from "react";
import { Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

type Category = "All" | "Safety" | "Navigation" | "Engineering" | "Medical" | "Security";
type StatusFilter = "All Courses" | "In Progress" | "Completed" | "Yet to Start" | "Newly Added";

interface CourseFilterProps {
  activeCategory: Category;
  setActiveCategory: (cat: Category) => void;
  statusFilter: StatusFilter;
  setStatusFilter: (s: StatusFilter) => void;
}

const courseTypes = ["All courses", "Assigned to You", "Recommended for You"] as const;
const categories = ["Safety Training", "Navigation", "Engineering", "Medical", "Security"] as const;
const statuses = [
  { label: "Completed", value: "Completed" as StatusFilter },
  { label: "In Progress", value: "In Progress" as StatusFilter },
  { label: "Not Started", value: "Yet to Start" as StatusFilter },
];

const CourseFilter = ({ activeCategory, setActiveCategory, statusFilter, setStatusFilter }: CourseFilterProps) => {
  const [open, setOpen] = useState(false);
  const [selectedCourseType, setSelectedCourseType] = useState("All courses");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    activeCategory === "All" ? [] : [activeCategory]
  );
  const [selectedStatus, setSelectedStatus] = useState<string>(
    statusFilter === "All Courses" ? "" : statusFilter
  );

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const applyFilters = () => {
    if (selectedCategories.length === 1) {
      setActiveCategory(selectedCategories[0] as Category);
    } else {
      setActiveCategory("All");
    }
    if (selectedStatus) {
      setStatusFilter(selectedStatus as StatusFilter);
    } else {
      setStatusFilter("All Courses");
    }
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center hover:bg-muted transition-colors flex-shrink-0">
          <Filter className="w-5 h-5 text-foreground" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[320px] p-0 overflow-y-auto">
        <SheetHeader className="flex flex-row items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-foreground" />
            <SheetTitle className="text-xl font-bold">Filter</SheetTitle>
          </div>
        </SheetHeader>
        <Separator />

        {/* Courses Section */}
        <div className="px-5 py-4">
          <h3 className="text-base font-bold text-foreground mb-3">Courses</h3>
          <div className="flex flex-col gap-4">
            {courseTypes.map((type) => (
              <label key={type} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-foreground">{type}</span>
                <Checkbox
                  checked={selectedCourseType === type}
                  onCheckedChange={() => setSelectedCourseType(type)}
                  className="w-5 h-5 border-2 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
              </label>
            ))}
          </div>
        </div>
        <Separator />

        {/* Category Section */}
        <div className="px-5 py-4">
          <h3 className="text-base font-bold text-foreground mb-1">
            Category <span className="text-muted-foreground font-normal text-sm">({selectedCategories.length}/{categories.length})</span>
          </h3>
          <div className="flex flex-col gap-4 mt-3">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-foreground">{cat}</span>
                <Checkbox
                  checked={selectedCategories.includes(cat)}
                  onCheckedChange={() => toggleCategory(cat)}
                  className="w-5 h-5 border-2 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
              </label>
            ))}
          </div>
        </div>
        <Separator />

        {/* Status Section */}
        <div className="px-5 py-4">
          <h3 className="text-base font-bold text-foreground mb-3">Status</h3>
          <div className="flex flex-col gap-4">
            {statuses.map((s) => (
              <label key={s.label} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-foreground">{s.label}</span>
                <Checkbox
                  checked={selectedStatus === s.value}
                  onCheckedChange={() => setSelectedStatus(selectedStatus === s.value ? "" : s.value)}
                  className="w-5 h-5 border-2 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Apply Button */}
        <div className="px-5 py-4 mt-auto">
          <button
            onClick={applyFilters}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CourseFilter;
