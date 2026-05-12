import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  { q: "What is SeaVerse?", a: "SeaVerse is an integrated Learning Management System designed for seafarers, by seafarers. Every course is developed and verified by industry experts, ensuring high-quality, practical, and relevant training that delivers real value at sea." },
  { q: "Why should I use SeaVerse?", a: "SeaVerse is replacing Seably across all Synergy vessels as the primary learning platform. It is built to be more intuitive, accessible, and flexible, allowing you to complete training at your own pace, on your own device, and at your own time." },
  { q: "Can I download and install the SeaVerse mobile app?", a: "Yes. The SeaVerse app is available on both the Google Play Store (Android) and the Apple App Store (iOS). You don't need to download an app for your computer. Simply log in through our secure web portal: www.SeaVerse.com." },
  { q: "Do I need internet access to complete my courses?", a: "An internet connection is required to register and sync your progress. However, SeaVerse allows you to download courses in advance (on mobile/tablet). Once downloaded, training can be completed offline without the internet. Your progress will auto-sync the next time you are online." },
  { q: "What formats of content are available?", a: "SeaVerse supports multiple learning formats for flexible study. You can access lessons in video, PDF, and PPT formats directly within the app. All materials open in easy-to-use players without needing extra downloads." },
  { q: "What score do I need to pass a course?", a: "Most courses require a 70% passing score. A few advanced modules may require 80%, 90%, or even 100% to pass." },
  { q: "Can I take multiple courses at the same time?", a: "Yes. You can be enrolled in multiple courses simultaneously. Each course will show its progress status clearly on your dashboard." },
  { q: "What happens if I don't meet the passing score?", a: "You can retake the course as many times as needed until you achieve the required passing percentage." },
  { q: "How are courses assigned to me?", a: "Courses are assigned to your rank and vessel type, following a pre-defined training matrix that is regularly updated by the office." },
  { q: "Where can I find my certificate after completing a course?", a: "Certificates are automatically emailed to your registered address. You can also access them anytime under the \"You\" section in the SeaVerse app." },
  { q: "In which languages are courses available?", a: "Currently, all courses are available in English. Additional languages will be introduced in the future as SeaVerse expands." },
  { q: "Do I have to complete courses only while offshore?", a: "No. You may complete your courses either onboard or ashore, whenever it is most convenient for you, as long as it's within the course deadline shown in your dashboard." },
  { q: "Do I need to inform my Master or the office about my training progress?", a: "No. Your progress is automatically synced and visible to the office in real time." },
  { q: "Do I have to pay for SeaVerse courses?", a: "No. All content on SeaVerse is free of cost for Synergy seafarers registered through the official SeaVerse invite." },
  { q: "Can I access my courses offline?", a: "Yes. You can download courses in advance on the mobile app and your progress syncs when you reconnect." },
  { q: "What happens if I fail a quiz?", a: "If failed, the progress for that quiz remains 0%. You may need to retake it if allowed." },
  { q: "Can I switch between web and mobile?", a: "Yes. Your progress syncs across web and mobile when you're online." },
  { q: "How do I know if I've completed a course?", a: "Once all lessons are 100% complete, your course will show as Completed in the dashboard and the certificates will be available for download shortly after that." },
  { q: "Will I get a certificate for every course?", a: "Certificates are available only if the admin has enabled them for that course." },
  { q: "What happens if I lose the internet in the middle of a quiz?", a: "The attempt may not be saved. It's best to take quizzes online unless offline quiz mode is explicitly supported." },
];

const Faq = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 pb-8">
      <div className="pt-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-6 pt-4">
        <h1 className="text-2xl font-bold text-foreground mb-1">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Find answers to common questions about SeaVerse.
        </p>
      </div>

      <Accordion type="single" collapsible className="border border-border rounded-lg overflow-hidden">
        {faqData.map((item, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className={i === 0 ? "border-b" : ""}>
            <AccordionTrigger className="px-4 py-3.5 text-left text-sm font-medium text-foreground hover:bg-muted/50 hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="px-4 text-sm text-muted-foreground leading-relaxed">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Faq;
