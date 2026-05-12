import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const allComments = [
  { name: "John", date: "Oct 15, 2025", text: "The course offered a wealth of knowledge and kept my attention throughout. I found the explanations to be straightforward and the real-world examples particularly helpful." },
  { name: "Alex", date: "Nov 5, 2025", text: "I found the course to be both enlightening and enjoyable. The clarity of the explanations and the relevant examples made the learning experience very effective." },
  { name: "Maria", date: "Nov 12, 2025", text: "Very well-structured course. The video lessons were clear and concise, and the quizzes helped reinforce the key concepts effectively." },
  { name: "David", date: "Nov 20, 2025", text: "Excellent content and well-paced delivery. The practical examples really helped me understand the material better. Highly recommended for anyone in the field." },
  { name: "Sophia", date: "Dec 1, 2025", text: "Great course overall. The instructor explains complex topics in a very accessible way. I especially appreciated the downloadable reference materials." },
  { name: "James", date: "Dec 8, 2025", text: "One of the best maritime training courses I've taken. The combination of videos, documents, and quizzes creates a comprehensive learning experience." },
  { name: "Emma", date: "Dec 15, 2025", text: "Really informative and engaging. The real-world scenarios discussed throughout the course made the learning feel very relevant to my daily work onboard." },
  { name: "Carlos", date: "Dec 22, 2025", text: "Solid course with excellent production quality. The structured approach to each topic made it easy to follow and retain the information presented." },
  { name: "Priya", date: "Jan 3, 2026", text: "Thoroughly enjoyed this course. It covered all the essential topics comprehensively. The quiz questions were challenging but fair." },
  { name: "Olaf", date: "Jan 10, 2026", text: "Very practical and well-organized. I could apply what I learned immediately in my work. The reference documents are a great bonus for future use." },
];

const CourseComments = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(`/course/${id}`)}
            className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center hover:bg-border transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">All Comments</h1>
          <span className="text-sm text-muted-foreground">({allComments.length})</span>
        </div>
      </div>

      {/* Comments List */}
      <div className="max-w-2xl mx-auto px-5 py-2">
        {allComments.map((c, i) => (
          <div key={i} className={`py-4 ${i < allComments.length - 1 ? "border-b border-border" : ""}`}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-foreground">{c.name}</p>
              <p className="text-xs text-muted-foreground">{c.date}</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseComments;
