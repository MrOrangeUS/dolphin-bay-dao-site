/**
 * Dolphin Bay DAO — Auto‑reply script for Google Forms
 *
 * This script sends a welcome email to each new respondent who fills out
 * the signup Google Form. It uses the respondent’s email address
 * automatically collected by the form and greets them by their first name.
 *
 * Setup steps:
 * 1. In your Google Form, open the Script editor (⋮ menu → Script editor).
 * 2. Replace the contents with this file’s code.
 * 3. Update the `inviteLink` constant with your signup form URL if needed.
 * 4. Save and authorize the script when prompted.
 * 5. Set up an **on form submit** trigger (Triggers → Add Trigger → choose
 *    `onFormSubmit` and set event type to **On form submit**).
 */

const SUBJECT = "Welcome to Dolphin Bay DAO 🌊🐬";
const FROM_NAME = "Dolphin Bay DAO Team";

/**
 * Triggered on form submit. Sends a personalized welcome email.
 * @param {Object} e The event object from the form submission.
 */
function onFormSubmit(e) {
  // Map form item responses into an object keyed by question title
  const responses = e.response.getItemResponses()
    .reduce((acc, r) => {
      acc[r.getItem().getTitle()] = r.getResponse();
      return acc;
    }, {});
  // Collect the respondent's email (requires "Collect email addresses" in Form settings)
  const email = e.response.getRespondentEmail();
  // Extract the first name from the "Full Name" question
  const fullName = responses["Full Name"] || "Neighbor";
  const firstName = fullName.split(" ")[0] || "Neighbor";

  const html = HtmlService.createHtmlOutput(emailTemplate(firstName)).getContent();
  GmailApp.sendEmail(email, SUBJECT, stripHtml(html), {
    name: FROM_NAME,
    htmlBody: html,
  });
}

/**
 * Builds the HTML email template.
 * @param {string} firstName The recipient's first name.
 * @return {string} HTML content of the email.
 */
function emailTemplate(firstName) {
  // Update this with your actual signup form link
  const inviteLink = "https://forms.gle/YOUR-FORM-ID";
  return `
    <div style="font-family:Arial,sans-serif;color:#222;background:#f5f9fc;padding:24px">
      <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;border:1px solid #e6eef6">
        <div style="background:#0a3d62;color:#fff;padding:20px 24px">
          <h1 style="margin:0;font-size:22px">🌊 Dolphin Bay DAO</h1>
          <div style="opacity:.9">Resident‑Run · Transparent · Future‑Focused</div>
        </div>
        <div style="padding:24px">
          <p>Hi ${firstName},</p>
          <p>✅ You’re officially part of <b>Dolphin Bay DAO</b> — the resident‑run system replacing our outdated HOA with fairness, transparency, and growth.</p>
          <ul>
            <li><b>Regular updates</b> as we build.</li>
            <li><b>Pilot vote</b> invite (low‑stakes demo).</li>
            <li><b>Surplus‑positive community</b> focused on improvements, not lawsuits.</li>
          </ul>
          <p>Know a neighbor who said YES? Invite them here:</p>
          <p><a href="${inviteLink}" style="background:#0a3d62;color:#fff;padding:12px 18px;border-radius:6px;text-decoration:none;display:inline-block">Invite a Neighbor ➜</a></p>
          <p>— Dolphin Bay DAO Team</p>
        </div>
        <div style="background:#f0f8fb;color:#555;padding:12px 24px;font-size:12px;text-align:center">
          Dolphin Bay DAO · Powered by Residents
        </div>
      </div>
    </div>`;
}

/**
 * Removes HTML tags to provide a plaintext fallback for the email.
 * @param {string} html The HTML content.
 * @return {string} Plaintext version.
 */
function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}