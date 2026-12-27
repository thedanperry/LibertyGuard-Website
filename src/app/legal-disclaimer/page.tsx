import Link from 'next/link';

export const metadata = {
  alternates: { canonical: 'https://liberty-guard-website.vercel.app/legal-disclaimer' },
};

export default function LegalDisclaimer() {
  return (
    <div className="min-h-screen bg-climate-black text-climate-cream">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="font-climate-bold text-6xl md:text-8xl text-climate-red text-center mb-16">
          LEGAL DISCLAIMER
        </h1>

        <div className="space-y-8 text-climate-cream">
          <div className="text-center mb-8">
            <p className="text-sm opacity-60">Effective Date: October 2025</p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Age Restrictions</h2>
            <p className="text-lg leading-relaxed mb-4">
              This application is intended for users 18 years of age or older. By using this application, you represent and warrant that you are at least 18 years old. 
              Users under 18 are prohibited from using this application without parental supervision and consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Critical Legal Notice</h2>
            <p className="text-lg leading-relaxed mb-4 font-bold">
              ATTENTION: This application and its associated guides are provided for EDUCATIONAL AND INFORMATIONAL PURPOSES ONLY. 
              The information contained herein regarding civil resistance, protest activities, legal rights, and survival techniques 
              is not intended as legal advice, professional guidance, or instruction for any specific situation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">First Amendment Protected Speech</h2>
            <p className="text-lg leading-relaxed mb-4">
              This application constitutes protected speech under the First Amendment to the United States Constitution. The content, 
              including information about civil rights, constitutional protections, legal procedures, and historical examples of civil 
              resistance, is educational material protected by the fundamental right to freedom of speech and expression.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The developers and publishers exercise their constitutional right to disseminate information about civil rights, legal 
              procedures, and historical examples of peaceful resistance. This application does not advocate violence, illegal activities, 
              or any actions that would violate applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Developer Neutrality and Personal Views</h2>
            <p className="text-lg leading-relaxed mb-4">
              The developers, publishers, and distributors of this application maintain strict neutrality regarding the personal views 
              and political positions of users. This application is a tool for education and information dissemination, not a platform 
              for political advocacy by its creators.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The inclusion of information about civil resistance, constitutional rights, and legal procedures does not constitute 
              endorsement of any particular political viewpoint, party, or ideology by the developers. Users are solely responsible 
              for their own political views, actions, and decisions.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The developers' personal political views, if any, are separate and distinct from this application. This tool is designed 
              to provide objective information about legal rights and procedures, regardless of the developers' personal beliefs or affiliations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Government Liability and Retaliation Protection</h2>
            <p className="text-lg leading-relaxed mb-4">
              The developers, publishers, and distributors of this application are protected by the First Amendment and cannot be held 
              liable for government actions, investigations, or retaliation based on the content of this application. The dissemination 
              of educational information about constitutional rights and legal procedures is protected speech.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Any government investigation, surveillance, or adverse action against users of this application does not create liability 
              for the developers. Users assume all risks associated with government scrutiny of their activities, whether related to 
              this application or otherwise.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The developers reserve the right to cooperate with lawful government investigations while maintaining their constitutional 
              rights and protections. Any cooperation will be limited to lawful requests and will not extend beyond legal requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Not Legal Advice</h2>
            <p className="text-lg leading-relaxed mb-4">
              The legal information provided in this application and guides is general information about laws and constitutional rights. 
              It is not legal advice for your specific situation. Laws vary by jurisdiction and change frequently. For advice about your 
              specific legal situation, consult with a licensed attorney in your jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">No Attorney-Client Relationship</h2>
            <p className="text-lg leading-relaxed mb-4">
              Use of this application and its guides does not create an attorney-client relationship between you and the developers, 
              publishers, or any legal aid organizations mentioned in the guides. Contact legal aid organizations directly to establish representation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Jurisdictional Variations</h2>
            <p className="text-lg leading-relaxed mb-4">
              Laws regarding protests, civil resistance, recording police, and related activities vary significantly between states and localities. 
              Information provided reflects general principles and federal law but may not accurately describe law in your specific jurisdiction. 
              Research local laws or consult with local attorneys before engaging in activities that may have legal consequences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">International Users</h2>
            <p className="text-lg leading-relaxed mb-4">
              This application is designed primarily for users in the United States. International users are responsible for compliance with their local laws. 
              Information provided may not be applicable or legal in your jurisdiction. Use of this application outside the United States is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Laws Change</h2>
            <p className="text-lg leading-relaxed mb-4">
              Legal information in this application may become outdated as laws change through legislation, court decisions, and executive action. 
              We cannot guarantee that legal information is current. Verify current law before relying on information in this application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Emergency Services</h2>
            <p className="text-lg leading-relaxed mb-4">
              This application is not a substitute for emergency services. In life-threatening emergencies, call 911 immediately. 
              The emergency beacon feature is designed to alert your personal contacts, not emergency services. Always contact appropriate 
              emergency services directly for immediate assistance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Medical Information Disclaimer</h2>
            <p className="text-lg leading-relaxed mb-4">
              Medical information provided in this application is for educational purposes only and is not intended as medical advice. 
              Always consult with qualified medical professionals for medical advice, diagnosis, or treatment. In emergency situations, 
              call 911 or seek immediate medical attention.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">User-Generated Content</h2>
            <p className="text-lg leading-relaxed mb-4">
              Users may submit alerts, messages, and other content through this application. We do not endorse or verify user-generated content. 
              Users are solely responsible for the accuracy and legality of their submissions. We reserve the right to moderate or remove content 
              that violates our guidelines or applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Media Evidence and Chain of Custody</h2>
            <p className="text-lg leading-relaxed mb-4">
              While this application provides tools for documenting incidents, we cannot guarantee the legal admissibility of media evidence captured 
              through the app. Chain of custody, authentication, and legal admissibility are the user's responsibility. Consult with legal professionals 
              regarding the use of any evidence in legal proceedings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Safety and Risk</h2>
            <p className="text-lg leading-relaxed mb-4">
              Activities described in this application, including protest activities, civil resistance, and survival techniques, 
              carry inherent risks including but not limited to arrest, injury, legal consequences, and personal harm. 
              You assume all risks associated with any activities you choose to undertake based on information in this application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Service Availability</h2>
            <p className="text-lg leading-relaxed mb-4">
              We strive to maintain service availability but cannot guarantee uninterrupted access. Service may be interrupted due to technical issues, 
              maintenance, force majeure events, or external factors beyond our control. We are not liable for any consequences of service interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Data Security and Breach Liability</h2>
            <p className="text-lg leading-relaxed mb-4">
              While we implement security measures to protect user data, no system is completely secure. We are not liable for data breaches, 
              unauthorized access, or data loss. Users are responsible for maintaining the security of their devices and account information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Limitation of Liability</h2>
            
            <h3 className="text-xl font-bold mb-2">To the Maximum Extent Permitted by Law</h3>
            <p className="text-lg leading-relaxed mb-4">
              The developers, publishers, distributors, and all affiliated parties disclaim all liability for any injuries, damages, 
              legal consequences, financial losses, or other harm resulting from use of this application or reliance on information contained therein.
            </p>

            <h3 className="text-xl font-bold mb-2">Government Actions and Investigations</h3>
            <p className="text-lg leading-relaxed mb-4">
              The developers, publishers, and distributors are not liable for any government investigations, surveillance, arrests, 
              prosecutions, or other adverse government actions taken against users of this application. Users assume all risks 
              associated with government scrutiny of their activities and any consequences thereof.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The developers cannot be held responsible for any government retaliation, harassment, or adverse treatment of users 
              based on their use of this application or participation in activities described therein. Such actions are beyond 
              the developers' control and are the sole responsibility of the government entities involved.
            </p>

            <h3 className="text-xl font-bold mb-2">You Assume All Risks</h3>
            <p className="text-lg leading-relaxed mb-4">
              Use of this application is at your own risk. You assume full responsibility for all consequences of your actions, 
              including legal consequences of protest activities, medical consequences of first aid attempts, financial consequences 
              of purchases, and any other outcomes resulting from use of this application.
            </p>

            <h3 className="text-xl font-bold mb-2">No Warranties</h3>
            <p className="text-lg leading-relaxed mb-4">
              This application and its content are provided 'as is' without warranties of any kind, express or implied, including but not 
              limited to warranties of accuracy, completeness, fitness for particular purpose, or non-infringement.
            </p>

            <h3 className="text-xl font-bold mb-2">Indemnification</h3>
            <p className="text-lg leading-relaxed mb-4">
              By using this application, you agree to indemnify and hold harmless the developers, publishers, and distributors from any 
              claims, damages, or expenses arising from your use of the application or your violation of any laws or rights of others.
            </p>

            <h3 className="text-xl font-bold mb-2">Severability</h3>
            <p className="text-lg leading-relaxed mb-4">
              If any provision of this disclaimer is found unenforceable, the remaining provisions remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-climate-red mb-4">Final Warning</h2>
            <p className="text-lg leading-relaxed mb-4 font-bold">
              Resistance to authoritarian government is dangerous. People are arrested. People are injured. People face serious legal 
              and personal consequences. This application provides information about resistance, but you alone decide whether to engage 
              in resistance activities and you alone bear the consequences of those decisions. We cannot protect you from those consequences. 
              We can only provide information to help you make informed decisions about the risks you choose to accept.
            </p>
          </section>

          <div className="mt-16 pt-8 border-t border-climate-red text-center">
            <p className="text-sm opacity-60">
              This Legal Disclaimer is effective as of October 2025 and applies to all users of the LibertyGuard application.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-climate-red hover:text-climate-cream transition-colors font-bold text-lg">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
