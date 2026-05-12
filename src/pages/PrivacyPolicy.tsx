import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-lg font-bold text-foreground">Privacy Policy</h1>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-6 space-y-6">
        <h2 className="text-xl font-bold text-primary">Privacy policy</h2>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Seaverse Privacy Policy was last updated 23rd May 2025.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Welcome to Seaverse. We respect your privacy and will be collecting and processing your personal data with utmost accountability and care in alignment with all applicable statutes and regulations.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Seaverse is committed to ensure all collection, storage and processing of personal data as a part of our LMS and related services are in complete compliance towards all applicable acts and regulations including, EU GDPR.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          We want you to be aware and understand what personal data of yours we collect, use, and share data and how. This Privacy Policy describes those aspects in a clear an concise manner along with your rights regarding your personal data.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Unless we refer you to a different policy otherwise, this Privacy Policy applies for all personal data processing during your visit to and usage of the Seaverse Learning Management System and related services (the "Services"). It also applies to prospective customers of our business and enterprise products.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          By using Seaverse and related Services, you acknowledge and agree to the terms of this Privacy Policy. You may not use the Services if you don't agree with this Privacy Policy or any other agreement that governs your use of the Services.
        </p>

        {/* Table of Contents */}
        <div>
          <h3 className="font-bold text-foreground mb-3">Table of Contents</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
            <li>What Data We collect about you?</li>
            <li>What We Use Your Data For</li>
            <li>Where will the data be stored and transferred to?</li>
            <li>How long the data be retained in our Systems?</li>
            <li>Whom We Share Your Data With</li>
            <li>Security of Data</li>
            <li>Your Rights</li>
            <li>Updates & Contact Info</li>
          </ol>
        </div>

        {/* Section 1 */}
        <h3 className="text-lg font-bold text-foreground">1. What Data We collect about you?</h3>

        <p className="text-sm text-muted-foreground leading-relaxed">
          We collect certain data from you directly, like information you enter yourself during the registration to or the usage of Seaverse, automated data generated during your use of this system including the details about your consumption of content, and other relevant data from other platforms and providers. We also collect some additional data automatically, like information about your device and what parts of our Services you interact with or spend time using. All data listed in this section is subject to the following processing activities: collecting, recording, structuring, storing, altering, retrieving, encrypting, pseudonymizing, erasing, combining, and transmitting.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Seaverse do not seek or collect any sensitive or special category of personal data nor any personal data of children below 18 years of age.
        </p>

        <h4 className="text-base font-semibold text-muted-foreground">1.1 Data You Provide to Us or that we collect from the recruitment agency</h4>

        <p className="text-sm text-muted-foreground leading-relaxed">
          We may collect certain category of personal data from or about you depending on how you use the Services. Below are scenarios to help you better understand the data we collect.
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">
          The following data is sought and collected from you directly or from the recruitment agency while registering and/or usage of the system:
        </p>

        {/* Table 1 */}
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-2 bg-foreground text-background">
            <div className="p-3 text-sm font-semibold border-r border-border">Personal data collected</div>
            <div className="p-3 text-sm font-semibold">Purpose of collection/ processing</div>
          </div>
          <div className="grid grid-cols-2">
            <div className="p-3 text-xs text-muted-foreground border-r border-border">
              <ul className="list-disc list-inside space-y-1">
                <li>Basic Personal Data (name, nationality, national identifier, photo, and so on),</li>
                <li>Contact Data (address, phone number, official and personal email,</li>
                <li>Authentication and Authorization details,</li>
                <li>Feedback details</li>
                <li>Subscriber Details (Owner and Vessel details)</li>
                <li>Employment details</li>
              </ul>
            </div>
            <div className="p-3 text-xs text-muted-foreground space-y-2">
              <p>For registration and maintenance of the account as a user of LMS.</p>
              <p>For communication and sending notifications as a part of your use of the LMS.</p>
              <p>Add and manage learning plans</p>
              <p>For Approval</p>
            </div>
          </div>
        </div>

        <h4 className="text-base font-semibold text-muted-foreground">1.2 Data We Collect through Automated Means from the system</h4>

        <p className="text-sm text-muted-foreground leading-relaxed">
          When you access and use Services (including browsing content), we collect certain data by automated means, including:
        </p>

        {/* Table 2 */}
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-2 bg-foreground text-background">
            <div className="p-3 text-sm font-semibold border-r border-border">Personal data collected</div>
            <div className="p-3 text-sm font-semibold">Purpose of collection/ processing</div>
          </div>
          <div className="grid grid-cols-2">
            <div className="p-3 text-xs text-muted-foreground border-r border-border">
              <ul className="list-disc list-inside space-y-1">
                <li>Login and logout details</li>
                <li>User device details – device ID, IP Address, cookies details</li>
                <li>Learning and course progress details</li>
                <li>Training details</li>
                <li>Activity logs on the system (Audit info)</li>
                <li>LMS reports</li>
              </ul>
            </div>
            <div className="p-3 text-xs text-muted-foreground space-y-2">
              <p>For system management and administration purposes.</p>
              <p>For facilitating and administering your usage of courses.</p>
              <p>For providing reports on the learning and course progress.</p>
            </div>
          </div>
        </div>

        <h4 className="text-base font-semibold text-muted-foreground">1.3 Data from Other Sources</h4>

        <p className="text-sm text-muted-foreground leading-relaxed">
          In addition to the information listed above, we may collect certain categories of personal data from other systems / platforms within Synergy and/or its associates.
        </p>

        {/* Section 2 */}
        <h3 className="text-lg font-bold text-foreground">2. What We Use Your Data For?</h3>

        <p className="text-sm text-muted-foreground leading-relaxed">
          We use your data to register you into Seaverse and provide you with the courses and other Services, ongoing communications with you, troubleshoot issues, secure against fraud and abuse, analyse how people use our Services, improve and update Seaverse and related Services and as required by law or necessary and lawful purposes as listed below:
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed">We use the data we collect through your use of the Services to:</p>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>To register you as an authorized user of Seaverse</li>
          <li>Verify the identity and provide appropriate access to Seaverse system and related services.</li>
          <li>Identify unique users across devices</li>
          <li>Provide and administer the Seaverse courses and Services, including to facilitate participation in courses, issue completion certificates, display customized content, and facilitate communication with other stake holders;</li>
          <li>Process your requests for courses and content, specific services, information, or features;</li>
          <li>Communicate with you about your account</li>
          <li>Manage your account and account preferences and personalize your experience</li>
          <li>Facilitate the System's technical functioning, including troubleshooting and resolving issues, securing the Services, and preventing fraud and abuse</li>
          <li>Solicit feedback from users on courses and system</li>
          <li>Learn more about your usage of the system and/or analysing the data</li>
          <li>Improve our Services and develop new products, services, and features</li>
          <li>Analyse trends and traffic and track usage data;</li>
        </ul>

        {/* Section 3 */}
        <h3 className="text-lg font-bold text-foreground">3. Where will the data be stored and transferred to?</h3>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>The Data collected will be stored in the secure servers and systems owned and managed by Seaverse, including the cloud platforms that we use as a part of the system.</li>
          <li>The data might be stored and/or transferred within or outside the region of collection, in order to fulfill the agreed and lawful processing. However, any transfer of data outside the region of data subjects will be done in compliance with the applicable Privacy acts and regulations.</li>
        </ul>

        {/* Section 4 */}
        <h3 className="text-lg font-bold text-foreground">4. How long the data be retained in our Systems?</h3>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>We apply a general rule of keeping personal data only for as long as required to fulfil the purposes for which it was collected, and in accordance to the applicable legal and regulatory requirements.</li>
          <li>Your information with us will be retained till there is a relevant business purpose and use of the same, unless:</li>
        </ul>
        <p className="text-sm text-muted-foreground leading-relaxed pl-5">
          ◦ The information is removed under specific request from your end and subsequent concurrence on the same from our end.<br />
          ◦ There is a genuine and valid requirement from our end for doing so triggered by business or regulatory/legal requirement.
        </p>

        {/* Section 5 */}
        <h3 className="text-lg font-bold text-foreground">5. Whom We Share Your Data With?</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We may share certain data about you with other parties including other organizations as given below and in alignment with all applicable statutes and regulations:
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We may share your data with third parties under the following circumstances or as otherwise described in this Privacy Policy:
        </p>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
          <li><strong>With Service Providers, Contractors, and Agents:</strong> We share your data with third-party companies who perform services on our behalf, like system development and support, fraud and abuse prevention, data analysis, hosting services, and so on.</li>
          <li><strong>With Seaverse Affiliates:</strong> We may share your data within our corporate family of companies to enable or support us in providing the Services.</li>
          <li><strong>With Analytics and Data Enrichment Services:</strong> As part of our use of third-party analytics tools like Google Analytics we share certain information that might contain some personal data or as de-identified data.</li>
          <li><strong>For Statutory or regulatory Compliance:</strong> We may disclose your data (all data categories) to authorized government agencies or authorities if we (in our sole discretion) have a good faith belief that the disclosure is required or permitted by law.</li>
          <li><strong>During a Change in Control:</strong> If Seaverse undergoes a business transaction like a merger, acquisition, corporate divestiture, or dissolution (including bankruptcy), or a sale of all or some of its assets, we may share, disclose, or transfer all of your data to the successor organization during such transition.</li>
        </ul>

        {/* Section 6 */}
        <h3 className="text-lg font-bold text-foreground">6. Security of Data</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We use appropriate security based on the type and sensitivity of data being stored. As with any internet-enabled system, there is always a risk of unauthorized access, so it's important to protect your password and to contact us if you suspect any unauthorized access to your account.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Seaverse takes appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal data that we collect and store. These measures vary based on the type and sensitivity of the data. Unfortunately, however, no system can be 100% secured, so we cannot guarantee that communications between you and Seaverse, the Services, or any information provided to us in connection with the data we collect through the Services will be free from unauthorized access by third parties.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Your password is an important part of our security system, and it is your responsibility to protect it. You should not share your password with any third party, and if you believe your password or account has been compromised, you should change it immediately and contact our System Support with any concerns.
        </p>

        {/* Section 7 */}
        <h3 className="text-lg font-bold text-foreground">7. Your Rights</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You have certain rights regarding the collection, storage and processing of your data, by us, in alignment with the applicable acts and regulation, including EU GDPR:
        </p>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
          <li><strong>"Right for information"</strong> – You have the right to be informed about the avenues in which your personal data is being collected and processed by Seaverse.</li>
          <li><strong>"Right for Access"</strong> – You have the right to have an access to your personal data that we have collected and stored as part of Seaverse.</li>
          <li><strong>"Right for Rectification"</strong> – You have the right to have personal data with Seaverse corrected and/or updated.</li>
          <li><strong>"Right to Deletion"</strong> – You have the right to request deletion of personal information that we have collected and stored about you.</li>
          <li><strong>"Right for data portability"</strong> – You have the right to request and receive the personal data you have provided us with in a machine-readable format in order to port to any similar, other system.</li>
          <li><strong>"Right of restriction of processing"</strong> – You have the right to request a restriction of processing of your personal data by Seaverse.</li>
        </ul>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We are committed to ensure all your rights with respect to your personal data are addressed and fulfilled satisfactorily at our end. However, in case you have any further concerns regarding your rights and or legality of processing your personal data, you have the right to lodge a complaint with the respective data protection authority of your region.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can raise any requests, questions or concerns about your data, our use of it, or your rights, with us at <a href="mailto:support@thesealearning.com" className="text-primary underline">support@thesealearning.com</a>. We will review the same and respond to you promptly.
        </p>

        {/* Section 8 */}
        <h3 className="text-lg font-bold text-foreground">8. Updates & Contact Info</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          When we make a material change to this policy, we'll notify users via in-app notice, or another mechanism as feasible and / or required by law. Changes become effective the day they're published.
        </p>

        <h4 className="text-base font-semibold text-foreground">8.1 Modifications to This Privacy Policy</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          From time to time, we may update this Privacy Policy. If we make any material change to it, we will notify you via email, through a notification posted on the Services, or as required by applicable law. Unless stated otherwise, modifications will become effective on the day they are posted. As permitted by applicable law, if you continue to use the Services after the effective date of any change, then your access and/or use will be deemed an acceptance of (and agreement to follow and be bound by) the revised Privacy Policy. The revised Privacy Policy supersedes all previous Privacy Policies.
        </p>

        <h4 className="text-base font-semibold text-foreground">8.2 Contact us</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          If you have any questions, concerns, or disputes regarding our Privacy Policy, or any other aspect to collection and processing of your personal data, please feel free to contact our privacy team (including our Data Protection Officer) at <a href="mailto:support@thesealearning.com" className="text-primary underline">support@thesealearning.com</a>.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8">
          You can also send postal mail to us at Sea Learning Pte. Ltd. 1, Kim Seng Promenade, #10-11/12, West Tower | Great World City, Singapore - 237 994.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
