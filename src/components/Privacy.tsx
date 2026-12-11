import { useNavigate } from "react-router";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  // Replace these placeholders with your church's actual details before publishing
  const CHURCH_NAME = "318 Church"; // Update if needed
  const CONTACT_EMAIL = "privacy@yourchurchdomain.org";
  const LAST_UPDATED = "December 11, 2026";

  return (
    <div className="fixed inset-0 h-full w-full bg-[#FDFDFD] text-gray-800 overflow-x-hidden overflow-y-auto pb-24">
      {/* TOP BAR */}
      <div className="sticky top-0 z-30 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-gray-100 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-[#446387] hover:text-[#36506B] px-3 py-2 rounded-xl hover:bg-blue-50/70 transition-colors"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Legal &amp; Privacy
          </span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-3xl mx-auto px-5 pt-10">
        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-[#E8EEF5] text-[#446387] flex items-center justify-center shadow-sm">
            <Shield size={24} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#446387] tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-400 font-medium">
            Last Updated: {LAST_UPDATED}
          </p>
        </div>

        {/* POLICY CARD */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-blue-900/5 border border-blue-50 space-y-8 text-sm leading-relaxed text-gray-600">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">1. Overview</h2>
            <p>
              {CHURCH_NAME} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
              respects your privacy and is committed to protecting the personal
              information you share when using our mobile and web application
              (the &ldquo;App&rdquo;). This Privacy Policy explains what
              information we collect, how we use it, and your choices regarding
              your data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              2. Information We Collect
            </h2>
            <p>
              We collect only the information necessary to provide church
              community features, communications, and account access:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-gray-700">Account &amp; Profile Information:</strong>{" "}
                Your name, email address, and unique user identifier collected
                when you create an account or sign in.
              </li>
              <li>
                <strong className="text-gray-700">Community &amp; User-Generated Content:</strong>{" "}
                Prayer requests you submit to the prayer board, messages sent in
                direct or group conversations, and event sign-up selections.
              </li>
              <li>
                <strong className="text-gray-700">Device &amp; Push Notification Tokens:</strong>{" "}
                Device push tokens (Apple Push Notification service or Firebase
                Cloud Messaging tokens) used solely to deliver announcements,
                event updates, devotional alerts, and chat notifications when
                enabled.
              </li>
              <li>
                <strong className="text-gray-700">Usage &amp; Read Status:</strong>{" "}
                Records of which announcements or events you have viewed so we
                can display accurate unread notification badges.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              3. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Authenticate your account and keep your session secure.</li>
              <li>
                Display your name alongside prayer requests, messages, and event
                registrations within the church community.
              </li>
              <li>
                Send push notifications for new announcements, upcoming events,
                elder devotionals, and direct messages.
              </li>
              <li>
                Provide access to sermons, live streams, and study resources.
              </li>
              <li>Maintain, troubleshoot, and improve App reliability.</li>
            </ul>
            <p className="font-medium text-gray-700 pt-1">
              We do not sell, rent, or trade your personal information to third
              parties, and we do not use your data for third-party advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              4. Third-Party Services &amp; Infrastructure
            </h2>
            <p>
              To operate the App securely, we rely on trusted infrastructure
              providers that process data on our behalf:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-gray-700">Google Firebase (Authentication, Firestore &amp; Cloud Storage):</strong>{" "}
                Used for secure user authentication, database storage, and
                devotional file hosting.
              </li>
              <li>
                <strong className="text-gray-700">Apple Push Notification service (APNs) &amp; Firebase Cloud Messaging:</strong>{" "}
                Used to deliver push notifications to your device.
              </li>
              <li>
                <strong className="text-gray-700">Cloud Hosting &amp; Media Delivery (Microsoft Azure, Cloudflare R2, Amazon IVS &amp; YouTube):</strong>{" "}
                Used to host our application API and stream sermons and live
                church services.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              5. Push Notifications &amp; Controls
            </h2>
            <p>
              You can opt out of push notifications at any time through your
              device&apos;s system notification settings. When you sign out of
              your account inside the App, your device push token is
              disassociated from your user profile so notifications are no
              longer sent to your signed-out device.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              6. Data Retention &amp; Account Deletion
            </h2>
            <p>
              You may edit or delete your own prayer requests directly inside
              the App at any time. We retain your account information for as
              long as your account remains active. You may request complete
              deletion of your account and associated personal data at any time
              by contacting us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#446387] font-semibold underline hover:text-[#36506B]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              7. Children&apos;s Privacy
            </h2>
            <p>
              The App is intended for general church congregation use and is not
              directed to children under the age of 13 without parental consent.
              We do not knowingly collect personal information from children
              under 13. If you believe a child has provided us with personal
              information, please contact us so we can promptly remove it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">
              8. Security &amp; Policy Updates
            </h2>
            <p>
              We use encrypted HTTPS connections and token-based authentication
              to protect your data in transit and at rest. We may update this
              Privacy Policy from time to time; any changes will be reflected by
              updating the &ldquo;Last Updated&rdquo; date at the top of this
              page.
            </p>
          </section>

          <section className="pt-4 border-t border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              9. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or your personal
              data, please contact {CHURCH_NAME} at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#446387] font-semibold underline hover:text-[#36506B]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}