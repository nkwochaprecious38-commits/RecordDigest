import type { Section } from "@/components/site/Sections";

export const HOME: Section[] = [
  { t: "home", eyebrow: "Record intelligence for plaintiff law firms", title: "Know the case sooner.",
    text: "RecordDigest reads the medical records and bills in your personal injury and mass tort matters, then turns them into chronologies, charge totals and first drafts your team can check against the source.",
    checks: ["Private workspaces", "Source-cited output", "Private file storage", "Attorney in control"] },
  { t: "strip", items: ["Motor vehicle", "Premises liability", "Medical negligence", "Product liability", "Workplace injury", "Mass torts", "Wrongful death"] },
  { t: "split", title: "Give your firm more hours with RecordDigest Agent.", text: "Less time paging through records, more time shaping the argument. RecordDigest Agent takes on the slow first pass over every file, so your team can spend its attention on judgment, strategy and the people you represent.", link: ["Meet the Agent", "/agent"] },
  { t: "header", title: "Built for every seat on a plaintiff team.", link: ["Who it's for", "/customers"], cards: [
    ["Attorneys", "Open a matter and see the treatment story, the billed total and the gaps before you decide what to do next."],
    ["Paralegals", "Upload records once, then work from a dated chronology with the source document beside each entry."],
    ["Intake staff", "Capture each enquiry, get a suggested priority with follow-up questions, and open a matter in one click."]] },
  { t: "darkCards", title: "Read closely. Every matter. Across the firm.", cards: [
    ["See each file clearly", "One view per matter", "Records, chronology, charges, liens, drafts and questions sit together, so nobody has to reassemble the story."],
    ["Move from intake to draft", "Fewer handoffs", "A lead becomes a matter, its records become a digest, and the digest becomes the basis of each draft."],
    ["Work the same way", "A repeatable first pass", "Each digest follows one structure: summary, events, charges, diagnoses and gaps."],
    ["Check before you rely", "Sources stay attached", "Events and charges name the document they came from, so review is a lookup rather than a hunt."]] },
  { t: "rows", rows: [
    ["Your clients' files stay yours.", "Each account sees only its own matters, enforced by row-level security in the database. Uploaded records sit in private storage. Files are sent to our AI provider only when you ask for an analysis.", "Security practices", "/security"],
    ["Designed around your review.", "RecordDigest produces working drafts, not final answers. Totals are added up in code, identical billed lines are counted once, and every draft stays editable until you are satisfied.", "Why RecordDigest", "/why-recorddigest"],
    ["Starts with the files you have.", "Upload PDFs, scanned images or text files from your computer. No migration and no change to your case management system is needed to begin.", "Integrations", "/integrations"]] },
  { t: "resources", title: "More resources to explore", cards: [
    ["Guide", "Building a medical chronology that holds up", "/resources/medical-chronology"],
    ["Guide", "What belongs in a demand package", "/resources/demand-package"],
    ["Checklist", "Reviewing AI output before you rely on it", "/resources/reviewing-ai-output"],
    ["Guide", "Keeping a lien ledger current", "/resources/lien-ledger"]] },
  { t: "faq", title: "FAQs", intro: "Answers to common questions about RecordDigest.", items: [
    ["How does AI help a personal injury firm?", "It does the first pass over long records: pulling out dated events, providers, diagnoses and billed amounts so your team starts from an organised draft."],
    ["What does a typical day with it look like?", "Log a new enquiry, open a matter, upload records, run a digest, ask follow-up questions and create the draft you need. Then verify and edit."],
    ["Will it work with our current systems?", "You upload files directly, so it runs alongside whatever you use now. Direct case management connections are not available yet."],
    ["What results should we expect?", "We don't publish outcome figures. Try it on your own files with the free monthly runs and judge the time saved for yourself."],
    ["Is client information safe?", "Access is restricted per account and files are private. RecordDigest does not claim HIPAA or SOC 2 certification, so confirm your own obligations before uploading protected health information."]] },
  { t: "ready", title: "Ready to", underline: "know the case sooner?", text: "Create an account and run your first digest on a matter of your own." },
];
