import React from 'react';
import { ScrollArea } from '../ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';

export const TermsContent = () => (
  <div className="space-y-4 text-sm text-stone-400 font-serif">
    <h3 className="text-amber-500 font-bold text-lg">TERMS AND CONDITIONS FOR sovray.com</h3>
    <p>Last Updated: March 28, 2025</p>
    <p>
      These Terms and Conditions ("Terms") constitute a legally binding agreement between you ("User" or "you") and Ever Diligent Consulting, LLC ("Company," "we," or "us") regarding your access to and use of the Retrieval-Augmented Generation as a Service software accessible at sovray.com ("TheSovereignStandard" or "Service").
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Acceptance of Terms</h3>
    <p>
      By accessing, registering for, or using sovray.com you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, you must not access or use the Service.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Definitions</h3>
    <p>"Content" refers to any data, text, files, information, software, graphics, or materials that users submit, upload, or transmit through the Service.</p>
    <p>"TheSovereignStandard" is provided by Ever Diligent Consulting, LLC.</p>
    <p>"User" refers to any individual or entity that accesses or uses the Service.</p>

    <h3 className="text-amber-500 font-bold text-lg">License Grant</h3>
    <p>
      Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, non-sublicensable license to access and use the Service for your internal business purposes. This license does not permit you to resell the Service or use it for any commercial purpose without our prior written consent.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">User Accounts</h3>
    <p>
      To access certain features of the Service, you may need to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account or any other breach of security.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">User Content</h3>
    <p>
      You retain all rights to any Content you submit, upload, or display while using sovray.com. By submitting Content to the Service, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, and display such Content solely for the purpose of providing and improving the Service.
    </p>
    <p>You acknowledge and agree that:</p>
    <ul className="list-decimal pl-5 space-y-1">
      <li>You are solely responsible for all Content you submit to the Service</li>
      <li>You submit all data on your own behalf</li>
      <li>You have all necessary rights and permissions to submit such Content</li>
      <li>The Content does not violate any applicable laws or regulations</li>
    </ul>

    <h3 className="text-amber-500 font-bold text-lg">Prohibited Uses</h3>
    <p>You agree not to:</p>
    <ul className="list-decimal pl-5 space-y-1">
      <li>Use the Service in any manner that could disable, overburden, damage, or impair the Service</li>
      <li>Use any robot, spider, or other automatic device to access the Service</li>
      <li>Introduce any viruses, Trojan horses, worms, or other harmful material</li>
      <li>Attempt to gain unauthorized access to the Service or its related systems</li>
      <li>Use the Service for any illegal purpose or in violation of any local, state, national, or international law</li>
    </ul>

    <h3 className="text-amber-500 font-bold text-lg">Intellectual Property Rights</h3>
    <p>
      The Service and its original content, features, and functionality are owned by Ever Diligent Consulting, LLC and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You may not copy, modify, create derivative works, publicly display, publicly perform, republish, or exploit the Service without our prior written consent.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Disclaimer of Warranties</h3>
    <p className="uppercase">
      THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS, WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE EXPRESSLY DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
    </p>
    <p className="uppercase">
      WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE, THAT THE RESULTS OBTAINED FROM THE USE OF THE SERVICE WILL BE ACCURATE OR RELIABLE, OR THAT ANY ERRORS IN THE SERVICE WILL BE CORRECTED.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Limitation of Liability</h3>
    <p className="uppercase">
      IN NO EVENT SHALL EVER DILIGENT CONSULTING, LLC, ITS DIRECTORS, OFFICERS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:
    </p>
    <ul className="list-decimal pl-5 space-y-1 uppercase">
      <li>YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICE</li>
      <li>ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICE</li>
      <li>ANY CONTENT OBTAINED FROM THE SERVICE</li>
      <li>UNAUTHORIZED ACCESS, USE, OR ALTERATION OF YOUR TRANSMISSIONS OR CONTENT</li>
    </ul>
    <p className="uppercase">
      THERE IS NO LIABILITY TO EVER DILIGENT CONSULTING, LLC, WHETHER BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), OR OTHERWISE.
    </p>
    <p className="uppercase">
      SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF CERTAIN WARRANTIES OR THE LIMITATION OR EXCLUSION OF LIABILITY FOR CERTAIN TYPES OF DAMAGES. THEREFORE, SOME OF THE ABOVE LIMITATIONS IN THIS SECTION MAY NOT APPLY TO YOU.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Indemnification</h3>
    <p>
      You agree to defend, indemnify, and hold harmless Ever Diligent Consulting, LLC and its officers, directors, employees, and agents from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the Service.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Termination</h3>
    <p>
      We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms.
    </p>
    <p>
      Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service or contact us to request account deletion.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Privacy and Security</h3>
    <p>
      Your use of the Service is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using the Service, you acknowledge that you have reviewed and agree to the terms of our Privacy Policy.
    </p>
    <p>
      You understand that the transmission of information over the internet is not completely secure. While we implement reasonable security measures, we cannot guarantee the security of your data transmitted to our Service.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Governing Law</h3>
    <p>
      These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law principles. Any legal action or proceeding arising under these Terms shall be brought exclusively in the federal or state courts located in the jurisdiction where Ever Diligent Consulting, LLC is headquartered.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Changes to Terms</h3>
    <p>
      We reserve the right to modify or replace these Terms at any time at our sole discretion. We will provide notice of any significant changes by posting the new Terms on the Service. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Severability</h3>
    <p>
      If any provision of these Terms is held to be invalid or unenforceable, such provision shall be struck and the remaining provisions shall be enforced.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">Contact Information</h3>
    <p>
      If you have any questions about these Terms, please contact us at <a href="https://everdiligentconsulting.com" className="text-amber-500 hover:underline">https://everdiligentconsulting.com</a>
    </p>

    <p className="uppercase font-bold mt-6">
      BY USING THESOVEREIGNSTANDARD, YOU ACKNOWLEDGE THAT YOU HAVE READ THESE TERMS OF SERVICE, UNDERSTAND THEM, AND AGREE TO BE BOUND BY THEM. IF YOU DO NOT AGREE TO THESE TERMS, YOU ARE NOT AUTHORIZED TO USE THE SERVICE.
    </p>
  </div>
);

export const PrivacyContent = () => (
  <div className="space-y-4 text-sm text-stone-400 font-serif">
    <h3 className="text-amber-500 font-bold text-lg">1. The Vault (Data Collection)</h3>
    <p>
      We collect only what is necessary to maintain the integrity of the ledger and your access to the Platform. 
      This includes your email address and authentication credentials. We do not sell your data to merchant guilds or data brokers.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">2. The Shadows (Tracking)</h3>
    <p>
      We operate in the shadows. We do not use third-party tracking cookies, analytics pixels, or advertising beacons. 
      Your movements within the Platform are your own.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">3. The Veil (Security)</h3>
    <p>
      Your data is encrypted in transit and at rest. While we employ the strongest fortification available, no fortress is impenetrable. 
      You acknowledge the inherent risks of transmission over the open internet.
    </p>

    <h3 className="text-amber-500 font-bold text-lg">4. Third Party Allies</h3>
    <p>
      We utilize trusted allies for payment processing (Stripe) and infrastructure (Supabase). 
      Their respective privacy policies govern the data you provide directly to them.
    </p>
  </div>
);

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'terms' | 'privacy';
}

export const LegalModal = ({ isOpen, onClose, type }: LegalModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-stone-950 border-stone-800 max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-amber-500">
            {type === 'terms' ? 'Terms of Sovereign Service' : 'Privacy Protocol'}
          </DialogTitle>
          <DialogDescription className="text-stone-500">
            Read carefully before proceeding.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[50vh] pr-4 mt-4 border-t border-stone-900 pt-4">
          {type === 'terms' ? <TermsContent /> : <PrivacyContent />}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};