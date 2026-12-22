import type { Section } from "@/components/site/Sections";

type Page = { title: string; description: string; sections: Section[] };
type T2 = [string, string];
const action = (text: string): Section => ({ t: "action", title: "Put RecordDigest to work", text });
const faq = (items: T2[]): Section => ({ t: "faq", title: "Frequently Asked Questions", items });
const strip: Section = { t: "strip", label: "Made for plaintiff practice areas", items: ["Motor vehicle", "Premises liability", "Medical negligence", "Product liability", "Workplace injury", "Mass torts"] };
const review: T2 = ["Do I still need to check the output?", "Yes. AI can misread scans, miss entries or get details wrong. Treat every result as a draft and verify it against the source records."];
const page = (title: string, description: string, sections: Section[]): Page => ({ title, description, sections });
const hero = (eyebrow: string, title: string, text: string, tone: "dark" | "light" = "light"): Section => ({ t: "hero", eyebrow, title, text, tone });

export const PAGES: Record<string, Page> = {
  "products/medical-chronologies": page("Medical Chronologies", "AI-drafted medical chronologies with sources.", [
    hero("AI Medical Chronologies", "Clear medical chronologies, drafted from your records", "Upload the file and RecordDigest Agent returns a dated timeline for you to verify.", "dark"),
    { t: "grid", tone: "dark", title: "From a stack of records to a working timeline", cards: [
      ["Ordered by date", "Events are sorted in code, so the sequence does not depend on how the records arrived."],
      ["Gaps called out", "Treatment or documentation gaps the model notices are listed for you to investigate."],
      ["Source beside each entry", "Each event names its document and, where it can be read, the page."]] },
    { t: "steps", title: "Start from the story, not the stack.", text: "Three steps from upload to review.", items: [
      ["Upload the records", "PDF, PNG, JPG or text, up to 15 MB per matter."], ["Run the digest", "Providers, events, diagnoses and billed lines are extracted into one structure."], ["Verify and use", "Check entries against the source, ask follow-up questions and draft from the result."]] },
    { t: "tabs", title: "A chronology built for checking, not just reading", items: [
      ["One upload", "Add every record to the matter", "Keep hospital, clinic, imaging and billing files together so the digest can read them as one history."],
      ["Structured timeline", "Date, provider, event, source", "The table gives your team a consistent shape to review on every case."],
      ["Find the detail", "Ask about anything in the file", "Put a plain-language question to the records and get an answer that names the documents it relied on."],
      ["Spot what is missing", "Turn gaps into requests", "Use the listed gaps to draft a records request and chase what you do not have."]] },
    { t: "compare", title: "A steadier way to review", text: "What changes when the first pass is drafted for you.",
      left: ["Manual first pass", [["Buried details", "Key entries sit deep in long files."], ["Limited capacity", "Each new matter means many more hours of reading."], ["Uneven format", "Every reviewer summarises differently."]]],
      right: ["The RecordDigest way", [["Organised draft", "A dated timeline with sources, ready to verify."], ["More room for matters", "Reviewers spend their time checking and deciding."], ["One structure", "Every matter is summarised the same way."]]] },
    faq([["What makes a useful chronology for an injury case?", "Accurate dates, the treating provider, what happened, and a reference back to the record."], ["Can I rely on it in court?", "Not without review. It is a working aid; verify every entry before using it."], ["Which files can I upload?", "PDF, PNG, JPG and plain text, with a 15 MB total per matter."], review]),
    action("Create an account and draft a chronology from your own records."),
  ]),
  "products/ai-demand-letter": page("Demand Letters", "Draft demand letters from your case records.", [
    hero("AI Demands", "Demand letters drafted from the record, ready for your judgment.", "RecordDigest builds a first draft from the digested facts and the billed total, so you start with substance instead of a blank page.", "dark"),
    { t: "grid", tone: "dark", title: "Detail where a demand needs it", cards: [
      ["Grounded in the digest", "The draft is written from extracted events, diagnoses and charges."], ["Fixed arithmetic", "The charge total is calculated in code and handed to the draft."], ["Visible blanks", "Missing facts appear as bracketed placeholders."], ["Yours to edit", "Revise in the browser, save and download."]] },
    { t: "steps", title: "Shape the letter around your argument", items: [["Digest the records", "Create the factual base for the draft."], ["Create the draft", "Choose Demand letter and generate it."], ["Edit and finish", "Add your liability theory, damages narrative and firm voice."]] },
    { t: "tabs", title: "Spend your time on persuasion", items: [
      ["First draft", "A structured starting point", "Treatment, injuries and specials arrive already organised."], ["Ask the file", "Recall a detail while you edit", "Question the records to confirm a date or a finding before it goes in the letter."], ["Verify", "Trace facts back", "Compare the draft with the chronology and its sources before sending."]] },
    { t: "compare", title: "Handle more demands with the same team", text: "A comparison with drafting from scratch.",
      left: ["Starting from blank", [["Re-reading", "Facts are gathered again for each letter."], ["Arithmetic by hand", "Totals are rebuilt and rechecked."], ["Bottlenecks", "Drafts wait for a free writer."]]],
      right: ["The RecordDigest way", [["Facts carried forward", "The digest feeds the draft."], ["Calculated totals", "Identical lines are counted once."], ["Faster starts", "A draft is waiting when you sit down to write."]]] },
    faq([["How does it speed up a demand?", "It assembles the facts and specials into a first draft you then refine."], ["Will it get me a better settlement?", "We make no such promise. Outcomes depend on the case and your advocacy."], ["Can I edit the draft?", "Yes, in the matter page, and download it as a text file."], review]),
    action("Digest a matter and draft your first demand."),
  ]),
  "products/ai-assistant": page("AI Assistant", "Ask questions across the records in a matter.", [
    hero("Legal AI Assistant", "A case chat that reads the whole file", "Ask about treatment, dates, billing or inconsistencies. The assistant answers from the documents in the matter and names them."),
    { t: "grid", title: "A second reader for your paralegals and attorneys", text: "Plain questions, answers tied to the file.", cards: [["Organise the records", "Ask for every visit to a provider or every mention of a symptom."], ["Examine the medicine", "Surface findings and inconsistencies worth a closer look. It is not medical advice."], ["Test your theory", "Ask what in the records cuts against your argument."]] },
    { t: "tabs", title: "How the assistant fits the work", items: [
      ["Ask naturally", "Write the question as you would say it", "No query syntax. Up to 2,000 characters per question."], ["Matter scope", "It reads only this matter", "Answers draw on the records uploaded to the case you have open."], ["Sources", "Check the named document", "Each fact should point to a file you can open and confirm."], ["History", "Keep the thread with the case", "Questions and answers are saved on the matter page."], ["Unknowns", "It is told to say when records are silent", "If the file does not answer, look for the record that would."]] },
    strip,
    faq([["How is this different from a general chatbot?", "It is given your matter's records with each question and instructed to answer only from them."], ["Do I need training?", "No. Type a question."], ["Does each question count as a run?", "Yes, each question uses one AI run from your monthly allowance."], review]),
    action("Upload a file and ask it your first question."),
  ]),
  "products/intake": page("Case Intake", "Capture and triage new enquiries.", [
    hero("Case Intake for Personal Injury", "Intake that keeps every enquiry in view", "Record who contacted you and what happened, get a suggested priority with follow-up questions, and open a matter when you accept."),
    { t: "grid", title: "Don't let a strong enquiry go quiet.", text: "A simple, structured path from first contact to open matter.", cards: [["One place for leads", "Name, contact, incident date and account of events."], ["AI-assisted triage", "A suggested priority with reasons, for a person to weigh."], ["One-click matters", "Turn an accepted lead into a matter with its details carried over."]] },
    { t: "tabs", title: "Structured from the first conversation", items: [["Capture", "Log the enquiry", "Staff enter the details during or after the call. RecordDigest does not answer phones or send messages."], ["Assess", "Get questions to ask", "The assessment suggests what to find out next. It does not accept or reject cases."], ["Convert", "Carry it into the matter", "Client name and incident date move across, ready for record uploads."]] },
    strip,
    faq([["Does it take calls automatically?", "No. There is no voice or SMS agent; your team enters enquiries."], ["Who decides whether to take a case?", "Your attorneys. The priority is only a suggestion."], ["Does an assessment use an AI run?", "Yes, one per assessment."], review]),
    action("Log your next enquiry in RecordDigest."),
  ]),
  "products/ai-drafting": page("Drafting", "Draft litigation documents from case facts.", [
    hero("AI Legal Drafting for Personal Injury", "Drafting that starts from your case facts", "Pick a document type and RecordDigest drafts it from the matter's digest, with placeholders where facts are missing."),
    { t: "grid", title: "What can you draft?", text: "Working first drafts for attorney review. Check law, rules and deadlines yourself.", cards: [["Letters of representation", "Open the claim with the parties you need to notify."], ["Demands", "Set out treatment, injuries and specials."], ["Complaints", "A factual skeleton to build pleadings on."], ["Discovery requests", "Requests shaped around the facts in the file."], ["Interrogatory responses", "A starting structure for your answers."], ["Deposition outlines", "Topics and facts to cover."], ["Mediation briefs", "The narrative and the numbers together."], ["Expert disclosures", "An outline to complete with your expert."]] },
    { t: "tabs", title: "Drafts tied to evidence you can check", items: [["Generate", "Choose a type and create", "The draft uses the latest digest for the matter."], ["Revise", "Edit in place", "Change anything, then save your version with the matter."], ["Export", "Take it with you", "Download the text and format it in your own letterhead and templates."]] },
    strip,
    faq([["Does it use my firm's templates?", "Not yet. Paste the draft into your template."], ["Does it research case law?", "No. It does not cite or verify legal authority."], ["What happens to missing facts?", "They are left as bracketed placeholders."], review]),
    action("Create your first draft from a digested matter."),
  ]),
  "products/case-economics": page("Case Economics", "Medical charges and lien ledger.", [
    hero("Case Ledger for Personal Injury", "See the billed charges and liens on every case", "RecordDigest extracts billed lines from uploaded bills and keeps your lien entries beside them."),
    { t: "grid", title: "The money picture, in one place.", text: "Extracted charges and tracked liens for each matter.", cards: [["Billed lines extracted", "Provider, date, description and amount from your bills."], ["Liens you control", "Record holder, type, amount and status."], ["Totals calculated in code", "Sums are computed, not generated by the model."]] },
    { t: "tabs", title: "Less spreadsheet work, more client time", items: [["Extract", "Bills become rows", "Run a digest and the charges are grouped by provider."], ["Track", "Add each lien", "Mark it open, negotiating or resolved."], ["De-duplicate", "Identical lines count once", "Lines matching on date, provider, description and amount are not added twice, and the number is shown."], ["Verify", "Compare with the bills", "Check extracted amounts against the originals before negotiating."]] },
    strip,
    faq([["Does it read adjustments and payments?", "No. It extracts billed charges. Track reductions yourself."], ["Are unrelated charges flagged?", "Not automatically. Review each line."], ["Are liens found automatically?", "No. You enter them."], review]),
    action("Total the specials on your next matter."),
  ]),
  "products/inbox": page("Record Inbox", "Bulk record upload by matter.", [
    hero("Document Intake for Personal Injury", "Put every record where it belongs.", "Add several files to a matter at once. They are ready for digesting and questions straight away."),
    { t: "grid", title: "Every document, in the right matter.", text: "A direct upload path with no sorting step later.", cards: [["Upload together", "Select multiple files in one go."], ["Kept with the case", "Files are stored privately under the matter."], ["Ready for questions", "New uploads are included the next time you digest or ask."]] },
    { t: "tabs", title: "A tidy file from the start", items: [["Select", "Choose the files", "PDF, PNG, JPG or text."], ["Store", "Private by default", "Only your account can read them."], ["Use", "Digest or ask", "Run a fresh digest after adding new records."], ["Remove", "Delete what does not belong", "Remove a file from the matter at any time."]] },
    strip,
    faq([["Can I forward email to RecordDigest?", "Not yet. Save attachments and upload them."], ["Is there a size limit?", "15 MB across one matter's records for analysis."], ["Does it match files to cases?", "You choose the matter when you upload."], review]),
    action("Upload a first batch of records."),
  ]),
  "products/case-communications": page("Case Communications", "Draft routine case letters.", [
    hero("Case Communications", "Take the blank page out of routine letters", "Draft records requests, client updates and insurer letters from the facts already in the matter."),
    { t: "grid", title: "Keep matters moving.", text: "RecordDigest writes the draft; your team reviews and sends it.", cards: [["Save time", "Routine letters start half written."], ["Extend the team", "Less retyping of names, dates and providers."], ["Work from the case", "Drafts use the matter's digest."]] },
    { t: "grid", tone: "white", title: "Routine writing behind every case", eyebrow: "Capabilities", cards: [["Insurance claims", "Draft a claim letter."], ["Medical records", "Draft a records request."], ["Missing information", "Turn listed gaps into follow-ups."], ["Client updates", "Explain where the case stands."]] },
    { t: "steps", title: "How It Works", items: [["Digest", "Establish the facts."], ["Draft", "Pick the letter type."], ["Review", "Edit and save."], ["Send", "Download and send through your own email or fax."]] },
    faq([["Does it place calls or send messages?", "No. It drafts documents only."], ["Is it a HIPAA authorization?", "No. Attach your own signed authorization to records requests."], ["Can I change the wording?", "Yes, everything is editable."], review]),
    action("Draft your next records request."),
  ]),
  agent: page("RecordDigest Agent", "One assistant for records, drafts and questions.", [
    { t: "hero", tone: "dark", eyebrow: "RecordDigest Agent", title: "One assistant for the whole file.", text: "Digesting, drafting and answering, all working from the records in your matter.", checks: ["Private workspaces", "Source names", "Editable drafts"] },
    strip,
    { t: "media", lime: true, eyebrow: "At the case level", title: "Helps build each case", text: "It turns records into structure, then helps you use it.", bullets: ["Chronology and summary", "Billed charge totals", "Drafts and record questions"], chips: ["Case Intake", "Chronologies", "Demand Letters", "Lien Ledger", "Drafting"] },
    { t: "media", flip: true, eyebrow: "Across your team", title: "A consistent process for the firm", text: "Every matter follows the same path, so anyone picking up a file knows where to look.", bullets: ["Lead to matter in one step", "One layout for every case", "History of questions kept with the matter"] },
    { t: "grid", tone: "dark", title: "What it works from", cards: [["The records", "The files you upload to a matter."], ["The digest", "Structured facts that feed each draft."], ["Your edits", "Saved drafts stay as you left them."]] },
    { t: "grid", tone: "white", title: "Careful by design", cards: [["Your review", "Nothing is filed or sent for you."], ["Traceable", "Entries name their documents."], ["Separated", "Accounts cannot read each other's data."], ["Plain limits", "Usage is counted and shown in Billing."]] },
    { t: "ready", title: "See how the Agent can help you", underline: "run lighter.", text: "Try it on your own matter with the free monthly runs." },
  ]),
  "mass-torts": page("Mass Torts", "Record review for mass tort dockets.", [
    hero("Legal AI for Mass Tort Litigation", "A steadier first pass across a heavy docket", "Open a matter for each claimant and give every file the same structured review."),
    { t: "strip", items: ["One matter per claimant", "Same digest structure", "Source-named events", "Editable drafts"] },
    { t: "media", eyebrow: "Qualify with care", title: "Screen enquiries consistently", text: "Log each claimant and use the assessment to see what still needs asking.", bullets: ["Suggested priority with reasons", "Follow-up questions", "Accepted leads become matters"] },
    { t: "media", lime: true, flip: true, eyebrow: "Build file by file", title: "Chronologies for each claimant", text: "Each matter gets its own timeline and diagnosis list.", bullets: ["Dated events with sources", "Gaps listed for follow-up", "Questions against the file"] },
    { t: "media", eyebrow: "Keep oversight", title: "Know where each file stands", text: "Your matter list shows each claimant and how many records are attached.", bullets: ["One list of matters", "Liens tracked per claimant", "Cross-matter analytics are not available yet"] },
    faq([["Is it a case management system?", "No. It handles records, drafts and intake."], ["Can it query all claimants at once?", "Not yet. Questions apply to one matter."], ["Does it apply court qualification criteria?", "Not automatically. Ask about each criterion within the matter."], ["Which plan suits a large docket?", "Compare monthly AI runs on the pricing page."], review]),
    action("Try the workflow on a single claimant file."),
  ]),
  "why-recorddigest": page("Why RecordDigest", "A focused tool for plaintiff record work.", [
    { t: "hero", eyebrow: "WHY RECORDDIGEST", title: "Built around the record, not around the chat box", text: "Plaintiff work turns on what the records say. RecordDigest keeps them at the centre of intake, review and drafting.", second: ["Compare approaches", "#compare"] },
    strip,
    { t: "grid", tone: "white", eyebrow: "The challenge", title: "Two jobs: win the case and run the firm", cards: [["At the case level", "Find the facts that matter and state them accurately."], ["At the firm level", "Do it the same way on every file without adding hours."]] },
    { t: "grid", tone: "mist", eyebrow: "Common approaches", title: "Where other routes stall", cards: [["Reading by hand", "Thorough, but slow and hard to scale."], ["General chatbots", "Not organised around your matters."], ["Templates alone", "Fast to open, but the facts still need gathering."]] },
    { t: "grid", tone: "dark", eyebrow: "What we focus on", title: "A tool that carries facts forward", cards: [["Matter context", "Each answer uses that matter's files."], ["Structured output", "Events, charges and diagnoses, not loose prose."], ["Deterministic sums", "Money is added by code."], ["Human control", "Drafts are yours to change."]] },
    { t: "table", eyebrow: "Comparison", title: "Approaches side by side", cols: ["RecordDigest", "General chatbot", "Manual review"], rows: [["Organised by matter", 2, 0, 1], ["Structured chronology", 2, 1, 1], ["Charges added in code", 2, 0, 0], ["Saved editable drafts", 2, 1, 1], ["Human judgment built in", 1, 0, 2]] },
    { t: "ready", title: "Ready to", underline: "see it on your files?", text: "Start with the free monthly runs." },
  ]),
  about: page("Our Company", "What RecordDigest is for.", [
    { t: "media", eyebrow: "Our Mission", title: "Make the record easier to understand", text: "Injured people depend on their lawyers to find what happened in pages of medical and billing paperwork. RecordDigest exists to organise that paperwork so legal teams can spend more of their time on the person behind it.", bullets: ["Show the source", "Say when something is unknown", "Leave decisions to people"] },
    { t: "grid", tone: "mist", title: "How we build", cards: [["Accuracy before polish", "Calculate what can be calculated, and label drafts as drafts."], ["Privacy by default", "Each account's data is walled off."], ["Plain claims", "We describe what the product does today."]] },
    action("See what RecordDigest does with your own records."),
  ]),
  customers: page("Who it's for", "Teams RecordDigest is designed for.", [
    hero("Customers", "Made for the people who build plaintiff cases", "Small and mid-sized teams that handle injury and mass tort matters."),
    { t: "grid", title: "By role", cards: [["Solo attorneys", "Get through record review without extra hires."], ["Litigation teams", "Share one structure for facts and drafts."], ["Intake staff", "Keep enquiries from slipping."]] },
    { t: "grid", tone: "white", title: "By matter type", cards: [["Motor vehicle", "Treatment timelines and specials."], ["Premises and product", "Incident facts and follow-up gaps."], ["Medical negligence", "Dense histories ordered by date."], ["Mass torts", "The same review for every claimant."]] },
    action("Start with one matter."),
  ]),
  pricing: page("Pricing", "RecordDigest plans and monthly AI runs.", [
    { t: "pricing", title: "Simple plans by monthly usage", text: "One product, three allowances. An AI run is one digest, draft, assessment or question." },
    faq([["What counts as an AI run?", "Each digest, draft, lead assessment or record question."], ["What happens at the limit?", "New AI runs pause until next month or until you upgrade. Your data stays available."], ["How do I pay?", "Through Stripe Checkout from the Billing page. Your plan changes once Stripe confirms payment."], ["How do I cancel?", "Contact support, or use the link in your Stripe receipt where offered."]]),
    { t: "ready", title: "Ready to", underline: "get started?", text: "Create an account and use your free runs first." },
  ]),
  security: page("Security", "How RecordDigest handles data.", [
    hero("Security", "Security", "What protects your matters today, stated plainly.", "dark"),
    { t: "prose", title: "Your data, separated by design", blocks: [["Account isolation", "Row-level security in the database limits every query to the signed-in account."], ["Private files", "Records are stored in a private bucket, in a folder only your account can read or write."], ["Payments", "Card details are entered on Stripe's pages and are not stored by RecordDigest."], ["AI processing", "When you run an analysis, the matter's files or facts are sent to Google's Gemini API to produce the result. Review Google's terms for that service."]] },
    { t: "grid", tone: "dark", title: "What we do not claim", text: "RecordDigest does not currently hold SOC 2 certification and does not offer a HIPAA business associate agreement.", cards: [["Before uploading", "Confirm your professional and privacy obligations."], ["Minimise", "Upload only what the work needs."], ["Delete", "Remove files or whole matters when finished."]] },
    action("Create a private workspace for your matters."),
  ]),
  integrations: page("Integrations", "Services RecordDigest connects to.", [
    { t: "hero", tone: "dark", center: true, eyebrow: "RecordDigest Integrations", title: "Works beside the tools you already use", text: "Upload from anywhere and take your drafts with you." },
    { t: "strip", items: ["PDF", "PNG and JPG", "Plain text", "Stripe Checkout", "Supabase", "Google Gemini"] },
    { t: "grid", tone: "lime", title: "What is connected today", cards: [["Stripe", "Subscription payments."], ["Supabase", "Sign-in, database and file storage."], ["Google Gemini", "Record analysis and drafting."]] },
    { t: "grid", tone: "white", title: "Moving work in and out", cards: [["Upload", "Add exported files from your document system."], ["Download", "Save drafts as text for your word processor."], ["Not yet available", "Direct case management, email and phone connections, and a public API."]] },
    faq([["Do you connect to our case management system?", "Not yet."], ["Is there an API?", "No public API yet."], ["How do documents get in?", "By uploading them to a matter."]]),
    action("Start with files you already have."),
  ]),
  support: page("Support", "Help with RecordDigest.", [
    hero("Support", "Support", "Getting started and common fixes.", "dark"),
    { t: "prose", title: "Help you can use now", blocks: [["Forgot your password?", "Use Forgot password on the sign-in page and follow the emailed link."], ["An upload failed", "Check the file is a PDF, PNG, JPG or text file and under 15 MB."], ["An analysis failed", "Try again. For very long files, split the matter's records into smaller sets."], ["Billing", "Your plan appears on the Billing page after Stripe confirms payment."], ["Contact", process.env.NEXT_PUBLIC_SUPPORT_EMAIL ? `Email ${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}.` : "A support email address has not been published yet."]] },
  ]),
  careers: page("Careers", "Working at RecordDigest.", [
    hero("Careers", "Help legal teams see the facts faster", "There are no open roles listed at the moment."),
    { t: "grid", title: "What we value", cards: [["Careful work", "Details matter when a case depends on them."], ["Plain language", "Say what is true and what is not yet built."], ["Ownership", "See a problem through to the user."]] },
  ]),
  resources: page("Guides", "Practical guides for plaintiff teams.", [
    hero("Resources", "Guides for working with records", "Short, practical reading for plaintiff teams."),
    { t: "resources", title: "All guides", cards: [["Guide", "Building a medical chronology that holds up", "/resources/medical-chronology"], ["Guide", "What belongs in a demand package", "/resources/demand-package"], ["Checklist", "Reviewing AI output before you rely on it", "/resources/reviewing-ai-output"], ["Guide", "Keeping a lien ledger current", "/resources/lien-ledger"]] },
  ]),
  "resources/medical-chronology": page("Building a medical chronology", "A practical method.", [{ t: "prose", title: "Building a medical chronology that holds up", blocks: [["Gather before you summarise", "List every provider the client saw, then confirm you hold records and bills for each."], ["One row per event", "Record the date, provider, what happened and where it is documented. Keep opinion out of the row."], ["Mark the gaps", "Long breaks in treatment and missing records will be noticed by the other side. Find the explanation early."], ["Verify", "Read the source for every entry you plan to quote."]] }]),
  "resources/demand-package": page("What belongs in a demand package", "Parts of a demand.", [{ t: "prose", title: "What belongs in a demand package", blocks: [["Liability", "State what happened and why the insured is responsible."], ["Treatment", "Tell the medical story in order, tied to records."], ["Specials", "Itemise charges and reconcile the total with the bills."], ["Exhibits", "Attach the records, bills, reports and photographs the letter relies on."]] }]),
  "resources/reviewing-ai-output": page("Reviewing AI output", "A checklist.", [{ t: "prose", title: "Reviewing AI output before you rely on it", blocks: [["Dates", "Confirm each against the record, especially on scanned pages."], ["Names and doses", "Check spelling, laterality, units and quantities."], ["Missing items", "Skim the source for anything significant that was left out."], ["Legal content", "Verify every legal statement and deadline independently."]] }]),
  "resources/lien-ledger": page("Keeping a lien ledger", "Lien tracking basics.", [{ t: "prose", title: "Keeping a lien ledger current", blocks: [["Open an entry early", "Add a lien when you learn of it, even before you have the amount confirmed."], ["Note the type", "Different lien types carry different rules and room to negotiate."], ["Update status", "Record negotiations as they happen."], ["Reconcile before disbursement", "Obtain final figures in writing."]] }]),
  "privacy-policy": page("Privacy Policy", "Privacy policy.", [{ t: "prose", title: "Privacy Policy", blocks: [["What we collect", "Account details, the matters, leads and files you add, AI results, usage counts and subscription status."], ["How it is used", "Only to provide the service, bill for it and keep it secure."], ["Service providers", "Supabase (accounts, database, storage), Google (AI processing), Stripe (payments) and our hosting provider."], ["Your choices", "You can delete files and matters in the app. Contact support to close your account."]] }]),
  "terms-of-service": page("Terms of Service", "Terms of service.", [{ t: "prose", title: "Terms of Service", blocks: [["The service", "RecordDigest organises documents and produces drafts. It does not provide legal or medical advice."], ["Your responsibility", "You must have the right to upload the material, meet your legal and professional duties, and verify all output."], ["Plans", "Paid plans are billed through Stripe. AI run allowances reset monthly and do not carry over."], ["Availability", "The service is provided as is, and may change. To the extent the law allows, we are not liable for decisions made from unverified output."]] }]),
};
