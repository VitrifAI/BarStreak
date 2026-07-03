// Political & Public International Law — 15 items
export const POLITICAL = [
  {
    id: "pol01", s: "political", t: "recall", topic: "Judicial review",
    q: "Enumerate the four requisites of judicial review, and name three recognized exceptions to the mootness doctrine.",
    a: "Requisites: (1) an actual case or controversy; (2) locus standi of the challenger; (3) the constitutional question is raised at the earliest opportunity; (4) the constitutional issue is the lis mota of the case. Mootness exceptions: grave constitutional violation; paramount public interest; need to formulate controlling principles; and issues capable of repetition yet evading review.",
    k: ["Actual case or controversy", "Legal standing (locus standi)", "Earliest opportunity", "Lis mota", "Any 3 mootness exceptions incl. capable of repetition yet evading review"],
  },
  {
    id: "pol02", s: "political", t: "hypo", topic: "Warrantless search — informant tips",
    q: "Police at a checkpoint receive a text from an anonymous informant that a red van carries marijuana. They flag down Dodong's red van, order everyone out, and conduct a full search of the cargo, finding bricks of marijuana. Dodong moves to suppress. Rule.",
    a: "Motion granted; the evidence is inadmissible. A warrantless extensive search of a moving vehicle requires probable cause, and under People v. Sapla an exclusive reliance on an unverified, anonymous tip does not constitute probable cause. Checkpoint stops permit only visual inspection. Since the intrusive search was invalid, the marijuana is fruit of the poisonous tree and excluded.",
    k: ["Extensive vehicle search needs probable cause", "Bare/unverified tip is not probable cause (Sapla)", "Checkpoints allow visual inspection only", "Exclusionary rule applies"],
  },
  {
    id: "pol03", s: "political", t: "recall", topic: "Martial law review",
    q: "State the constitutional limits on the President's proclamation of martial law and the modes of review by Congress and the Supreme Court.",
    a: "Grounds: invasion or rebellion, when public safety requires it. Duration: 60 days unless extended by Congress. The President must report to Congress within 48 hours; Congress, voting jointly, may revoke (the President cannot set aside the revocation) or extend. The Supreme Court may review the sufficiency of the factual basis in an appropriate proceeding filed by any citizen and must decide within 30 days; the standard is probable cause. Martial law does not suspend the Constitution or supplant civil courts.",
    k: ["Invasion or rebellion + public safety", "60 days; report to Congress in 48 hours", "Congress may revoke or extend (revocation cannot be set aside)", "SC review: any citizen, 30 days, sufficiency of factual basis/probable cause"],
  },
  {
    id: "pol04", s: "political", t: "hypo", topic: "Pardon and the right to run",
    q: "Former President Onofre was convicted of plunder by final judgment. The incumbent President granted him an absolute pardon 'hereby restoring his civil and political rights.' Onofre files a COC for Mayor. A rival argues his perpetual disqualification stands. Decide.",
    a: "Onofre may run. Under Risos-Vidal v. COMELEC, an absolute pardon that expressly restores civil and political rights restores the right to seek public elective office; the pardon removes the accessory penalties of perpetual absolute disqualification. The pardon here was unconditional and after final conviction, hence valid.",
    k: ["Pardon only after final conviction", "Absolute pardon restoring civil and political rights restores right to run (Risos-Vidal)", "Accessory disqualification removed", "Conclusion: COC stands"],
  },
  {
    id: "pol05", s: "political", t: "recall", topic: "Impeachment",
    q: "When is an impeachment complaint deemed 'initiated' for purposes of the one-year bar, and what is the effect of a verified complaint filed by at least one-third of all House members?",
    a: "Under Francisco v. House of Representatives, initiation occurs upon the filing of the verified complaint AND its referral to the Committee on Justice; the one-year bar runs from that point. A verified complaint filed or endorsed by at least one-third of all Members of the House constitutes the Articles of Impeachment itself, and trial by the Senate shall forthwith proceed.",
    k: ["Initiation = filing + referral to Committee on Justice (Francisco)", "One-year bar counted from initiation", "1/3 of all Members = automatic Articles, straight to Senate trial"],
  },
  {
    id: "pol06", s: "political", t: "hypo", topic: "RA 9225 / foreign passport",
    q: "Alona, a natural-born Filipina who became American, reacquired Philippine citizenship under RA 9225 and executed a sworn renunciation of US citizenship before filing her COC for Governor. After the renunciation but before the election, she twice used her US passport to enter the US. Is she qualified?",
    a: "No. Under Maquiling v. COMELEC, the use of a foreign passport after renouncing foreign citizenship negates the renunciation and reverts the candidate to dual-citizen status, which disqualifies her from elective office. Her COC is void; her votes are stray, and the qualified candidate obtaining the highest number of valid votes is proclaimed.",
    k: ["RA 9225 candidates need personal sworn renunciation", "Subsequent use of foreign passport negates renunciation (Maquiling)", "COC void; votes stray; second-placer doctrine inapplicable — highest qualified candidate wins"],
  },
  {
    id: "pol07", s: "political", t: "recall", topic: "Control vs. supervision",
    q: "Distinguish the President's power of control from the power of general supervision, and identify over whom each is exercised.",
    a: "Control is the power to alter, modify, nullify, or set aside what a subordinate has done and to substitute one's own judgment; it is exercised over all executive departments, bureaus, and offices. Supervision is merely the power to see to it that laws are faithfully executed and that subordinates perform their duties per law; the President exercises only general supervision over local government units and autonomous regions, and cannot substitute their judgment.",
    k: ["Control: alter/modify/set aside and substitute judgment", "Control over executive departments/offices", "Supervision: only ensure laws are followed", "Only supervision over LGUs"],
  },
  {
    id: "pol08", s: "political", t: "recall", topic: "Eminent domain — LGUs",
    q: "Enumerate the requisites for a valid exercise of eminent domain by a local government unit.",
    a: "(1) An ordinance — not a mere resolution — authorizing the local chief executive to expropriate; (2) the taking is for a public use, purpose, or welfare, or for the benefit of the poor and landless; (3) payment of just compensation; and (4) a valid and definite offer was previously made to the owner and was not accepted. Genuine necessity for LGU expropriation is judicially reviewable.",
    k: ["Ordinance, not resolution", "Public use/purpose/welfare", "Just compensation", "Prior valid and definite offer refused"],
  },
  {
    id: "pol09", s: "political", t: "hypo", topic: "Three-term limit",
    q: "Mayor Basilio served 2016–2019 and 2019–2022. During his second term he was preventively suspended for six months. Re-elected in 2022, he served until 2025. He runs again in 2025, arguing the suspension interrupted a term. Is he barred?",
    a: "Yes, he is barred by the three-term limit. Under Aldovino v. COMELEC, preventive suspension is not an interruption of a term because the officer does not lose title to the office; he merely fails to exercise its functions temporarily. Basilio was elected to and served three consecutive full terms, so a fourth consecutive term is prohibited.",
    k: ["Three consecutive term limit", "Preventive suspension ≠ interruption (Aldovino)", "Involuntary loss of title, not mere non-exercise, interrupts", "Barred from a fourth consecutive term"],
  },
  {
    id: "pol10", s: "political", t: "recall", topic: "Treaty vs. executive agreement",
    q: "Distinguish treaties from executive agreements in Philippine law, and state when the President may validly enter into a mere executive agreement.",
    a: "Treaties require Senate concurrence by two-thirds of all its Members to be valid and effective; executive agreements do not. Under Saguisag v. Ochoa, an executive agreement is valid if it merely implements an existing treaty, statute, or established policy and does not create new international obligations of a political nature; EDCA was sustained as implementing the MDT and VFA. The President may generally withdraw from treaties unilaterally, except where the Senate conditioned its concurrence or a statute intervenes (Pangilinan v. Cayetano).",
    k: ["Treaty needs 2/3 Senate concurrence", "EA valid if implementing existing treaty/law/policy (Saguisag/EDCA)", "Unilateral withdrawal allowed subject to Senate/statutory conditions (Pangilinan)"],
  },
  {
    id: "pol11", s: "political", t: "recall", topic: "UNCLOS zones",
    q: "State the breadth and the nature of coastal-State rights in the territorial sea, contiguous zone, EEZ, and continental shelf, and give the key holding of the 2016 South China Sea arbitral award.",
    a: "Territorial sea: 12 nautical miles — full sovereignty, subject to innocent passage. Contiguous zone: 24 nm — enforcement jurisdiction over customs, fiscal, immigration, sanitary laws. EEZ: 200 nm — sovereign rights (not sovereignty) to explore and exploit resources. Continental shelf: sovereign rights over seabed resources. The 2016 award held China's nine-dash line has no legal basis, no Spratly feature generates an EEZ, and China violated Philippine sovereign rights in its EEZ.",
    k: ["12 nm sovereignty + innocent passage", "24 nm contiguous enforcement zone", "200 nm EEZ sovereign rights (not sovereignty)", "2016 award: nine-dash line baseless; no Spratly EEZ; PH sovereign rights violated"],
  },
  {
    id: "pol12", s: "political", t: "hypo", topic: "Free speech — prior restraint",
    q: "During the campaign period, the city government orders a private cathedral to remove a 10-foot tarpaulin on its own fence listing candidates as 'Team Buhay' and 'Team Patay' for exceeding COMELEC's poster-size limits. Valid?",
    a: "Invalid. Under Diocese of Bacolod v. COMELEC, the tarpaulin is core political speech by private citizens, not election propaganda by candidates, so the size regulation cannot be applied to it. The order is a content-based prior restraint that fails strict scrutiny and also violates the church's property rights in its own premises.",
    k: ["Private citizens' political speech, not candidate propaganda", "Content-based restraint → strict scrutiny", "Prior restraint presumptively unconstitutional", "Order invalid (Diocese of Bacolod)"],
  },
  {
    id: "pol13", s: "political", t: "recall", topic: "Administrative due process",
    q: "Enumerate at least five of the Ang Tibay cardinal primary rights in administrative adjudication.",
    a: "(1) The right to a hearing and to submit evidence; (2) the tribunal must consider the evidence presented; (3) the decision must have something to support it; (4) the evidence must be substantial; (5) the decision must be rendered on the evidence presented or at least contained in the record and disclosed to the parties; (6) the tribunal must act on its own independent consideration of the law and facts; (7) the decision must state the issues and the reasons for the ruling.",
    k: ["Right to hearing/submit evidence", "Evidence must be considered and substantial", "Decision based on record evidence disclosed to parties", "Independent consideration; reasoned decision"],
  },
  {
    id: "pol14", s: "political", t: "recall", topic: "Ombudsman decisions",
    q: "To which court, and by what mode, are decisions of the Ombudsman in administrative disciplinary cases appealed? What decisions are final and unappealable?",
    a: "Appealable Ombudsman administrative decisions are taken to the Court of Appeals via a Rule 43 petition for review (Fabian v. Desierto). Decisions absolving the respondent, or imposing the penalties of public censure, reprimand, or suspension of not more than one month or a fine equivalent to one month's salary, are final and unappealable — reviewable only by certiorari for grave abuse.",
    k: ["Rule 43 to the Court of Appeals (Fabian)", "Exoneration and light penalties final and unappealable", "Certiorari remains for grave abuse"],
  },
  {
    id: "pol15", s: "political", t: "recall", topic: "State immunity",
    q: "May the funds of a State university deposited with a bank be garnished to satisfy a final judgment against it? Explain.",
    a: "No. Under UP v. Dizon, government funds and properties may not be seized under writs of execution or garnishment even to satisfy final judgments; the disbursement of public funds requires an appropriation, and the claimant must pursue the money claim with the Commission on Audit. Suability is not equivalent to liability, and consent to be sued does not include consent to execution.",
    k: ["Public funds cannot be garnished/executed", "Appropriation required; claim filed with COA", "Suability ≠ liability; consent to suit ≠ consent to execution"],
  },
];
