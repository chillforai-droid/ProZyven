import React from "react";
import Layout from "../components/Layout";
import SEO from "../components/SEO";

export default function TermsOfService() {
  return (
    <Layout>
      <SEO 
        title="Terms of Service - Zyven AI" 
        description="Read our terms of service to understand the rules and regulations for using our platform."
        canonical="https://zyven.ai/terms"
      />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-white/60">
          <p className="text-xl text-white/80">Last Updated: March 23, 2026</p>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Zyven AI, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">2. Description of Service</h2>
            <p>
              Zyven AI provides users with access to a rich collection of AI-powered tools, including but not limited to content generation, image analysis, and productivity boosters. You understand and agree that the Service is provided "AS-IS" and that Zyven AI assumes no responsibility for the timeliness, deletion, mis-delivery or failure to store any user communications or personalization settings.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">3. User Conduct</h2>
            <p>
              You agree to use the Service only for purposes that are permitted by (a) the Terms and (b) any applicable law, regulation or generally accepted practices or guidelines in the relevant jurisdictions. You agree not to engage in any activity that interferes with or disrupts the Service (or the servers and networks which are connected to the Service).
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">4. Intellectual Property Rights</h2>
            <p>
              The Service and its original content, features and functionality are and will remain the exclusive property of Zyven AI and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">5. Termination</h2>
            <p>
              We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">6. Limitation of Liability</h2>
            <p>
              In no event shall Zyven AI, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">7. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which Zyven AI operates, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at: <a href="mailto:terms@zyven.ai" className="text-indigo-400 hover:underline">terms@zyven.ai</a>
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
