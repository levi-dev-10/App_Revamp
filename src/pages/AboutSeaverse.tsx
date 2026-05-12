import { useNavigate } from "react-router-dom";
import { ArrowLeft, Anchor, Globe, Users, Shield } from "lucide-react";

const AboutSeaverse = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-5 pt-6 pb-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-xl font-bold text-foreground">About Seaverse</h1>
        </div>

        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Anchor className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Seaverse LMS</h2>
          <p className="text-sm text-muted-foreground mt-1">Version 2.5.0</p>
        </div>

        {/* About Paragraph */}
        <div className="rounded-xl border border-border bg-card p-5 mb-6">
          <p className="text-sm text-foreground leading-relaxed">
            Seaverse is a comprehensive Learning Management System designed specifically for maritime professionals. Our platform empowers seafarers with accessible, high-quality training and certification programs that meet international maritime standards.
          </p>
          <p className="text-sm text-foreground leading-relaxed mt-4">
            Built with the unique challenges of life at sea in mind, Seaverse delivers both online and offline learning experiences, ensuring that crew members can continue their professional development regardless of connectivity. From STCW compliance courses to advanced navigation training, our platform covers the full spectrum of maritime education.
          </p>
          <p className="text-sm text-foreground leading-relaxed mt-4">
            Our mission is to make maritime training more accessible, engaging, and effective — helping seafarers stay safe, compliant, and career-ready wherever they are in the world.
          </p>
        </div>

        {/* Key Features */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Key Features</p>
        <div className="rounded-xl border border-border bg-card divide-y divide-border mb-6">
          {[
            { icon: Globe, title: "Offline Learning", desc: "Download courses and learn without internet" },
            { icon: Users, title: "Group Training", desc: "Conduct instructor-led sessions onboard" },
            { icon: Shield, title: "STCW Compliant", desc: "Courses aligned with international standards" },
            { icon: Anchor, title: "Maritime Focused", desc: "Purpose-built for seafarers worldwide" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 p-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Made with ❤️ for seafarers</p>
          <p className="text-xs text-muted-foreground mt-0.5">© 2024 Seaverse LMS</p>
        </div>
      </div>
    </div>
  );
};

export default AboutSeaverse;
