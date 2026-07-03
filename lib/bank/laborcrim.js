// Labor Law & Social Legislation — 12 items
export const LABOR = [
  {
    id: "lab01", s: "labor", t: "recall", topic: "Tests of employment",
    q: "State the four-fold test and the control test's decisive role; when is the economic-reality test used?",
    a: "Four-fold test: (1) selection and engagement; (2) payment of wages; (3) power of dismissal; (4) power of CONTROL over the means and methods of work — the most decisive element. The economic-reality (economic dependence) test supplements it in borderline arrangements, asking whether the worker is dependent on the alleged employer for continued employment in that line of business. Contracts and titles do not control; actual practice does.",
    k: ["Selection, wages, dismissal, control", "Control over means and methods is decisive", "Economic dependence as supplementary test", "Actual practice over labels"],
  },
  {
    id: "lab02", s: "labor", t: "hypo", topic: "Gig platform riders",
    q: "Delivery riders of app platform 'Habol' are tagged 'independent partners.' The app assigns routes, sets delivery standards and rates, tracks them by GPS, and suspends accounts for low ratings. Riders claim regularization. Decide.",
    a: "The riders are employees. Applying the four-fold and economic-reality tests, the platform exercises control over the means and methods — algorithmic assignment, performance standards, unilateral rates, and the power to suspend (a power of dismissal). Jurisprudence has held app-based delivery riders to be employees notwithstanding 'partner' labels. Performing activities necessary and desirable to the platform's business, they are regular employees entitled to security of tenure.",
    k: ["Control via app: routes, standards, rates, GPS", "Suspension power = power of dismissal", "Economic dependence on the platform", "Labels don't control; riders are regular employees"],
  },
  {
    id: "lab03", s: "labor", t: "recall", topic: "Labor-only contracting",
    q: "When is contracting 'labor-only,' and what are the consequences for the principal?",
    a: "Labor-only contracting exists when the contractor (a) lacks substantial capital OR investments in tools and equipment AND the workers perform activities directly related to the principal's main business; or (b) does not exercise control over the workers' performance. Consequence: the contractor is a mere agent, and the PRINCIPAL becomes the direct employer of the workers for all purposes. In legitimate contracting, the principal is only solidarily liable for unpaid wages to the extent of the work performed.",
    k: ["No substantial capital/investment + directly related work, OR no control", "Contractor = agent; principal = direct employer", "Legitimate contracting: solidary liability for wages only"],
  },
  {
    id: "lab04", s: "labor", t: "recall", topic: "Probationary employment",
    q: "What are the limits on probationary employment, and what happens if the employer fails to communicate the standards for regularization?",
    a: "Probation may not exceed six months from the start of work, unless a longer period is set by an apprenticeship agreement or established company practice/extension agreed upon. The employer must make known to the employee the reasonable standards for regularization AT THE TIME OF ENGAGEMENT; failure to do so makes the employee a REGULAR employee from day one. A probationary employee may be dismissed for just/authorized causes or failure to meet the communicated standards.",
    k: ["Six-month cap (exceptions)", "Standards communicated at engagement", "No standards → regular from day one", "Grounds: just/authorized causes or failure to qualify"],
  },
  {
    id: "lab05", s: "labor", t: "hypo", topic: "Abandonment",
    q: "After a heated argument with the supervisor, machinist Edgar stopped reporting. Ten days later the company treated him as having abandoned his job. On day 15, Edgar filed an illegal dismissal complaint praying for reinstatement. Was there abandonment?",
    a: "No. Abandonment requires (1) failure to report for work without valid reason AND (2) a clear intention to sever the employment relationship shown by overt acts — the second element being decisive. The immediate filing of an illegal dismissal complaint with a prayer for reinstatement negates any intent to abandon. Mere absence is not abandonment; the employer also had to observe the twin-notice rule before terminating.",
    k: ["Two elements: unjustified absence + clear intent to sever (overt acts)", "Filing illegal-dismissal case negates abandonment", "Mere absence insufficient", "Twin-notice due process still required"],
  },
  {
    id: "lab06", s: "labor", t: "recall", topic: "Due process in dismissal",
    q: "State the twin-notice rule and the consequence of dismissing for a valid cause but without due process.",
    a: "First notice: a written charge specifying the acts and the company rule/legal ground violated, giving the employee at least five calendar days to explain; then an ample opportunity to be heard (a formal hearing when requested or when circumstances warrant); second notice: a written decision stating that all circumstances were considered. Dismissal for a proven just or authorized cause but WITHOUT due process remains VALID — but the employer pays nominal damages: ₱30,000 benchmark for just causes (Agabon) and ₱50,000 for authorized causes (Jaka).",
    k: ["First notice: specific acts + 5 days to explain", "Ample opportunity to be heard", "Second notice: reasoned decision", "Valid cause, bad process → valid dismissal + nominal damages (30k/50k)"],
  },
  {
    id: "lab07", s: "labor", t: "recall", topic: "Authorized causes",
    q: "Differentiate redundancy from retrenchment as to concept, proof, separation pay, and common procedure.",
    a: "Redundancy: the position is superfluous to the enterprise's actual needs; requires good faith and fair, reasonable criteria (preferred status, efficiency, seniority); separation pay of ONE month per year of service. Retrenchment: reduction of personnel to prevent substantial, serious, actual or imminent losses, PROVEN by audited financial statements, as a last resort with fair criteria; separation pay of ONE-HALF month per year. Both require written notice to the employee AND the DOLE at least 30 days before effectivity; a fraction of at least six months counts as one year.",
    k: ["Redundancy: superfluity; 1 month/year", "Retrenchment: proven imminent losses (audited FS), last resort; 1/2 month/year", "Fair criteria + good faith", "30-day twin notice to employee and DOLE"],
  },
  {
    id: "lab08", s: "labor", t: "recall", topic: "Reliefs for illegal dismissal",
    q: "Enumerate the reliefs of an illegally dismissed employee and the rule on reinstatement pending appeal.",
    a: "(1) Reinstatement without loss of seniority rights; (2) full backwages from dismissal until actual reinstatement (or until finality, where separation pay in lieu is awarded); (3) separation pay in lieu of reinstatement (one month per year) when reinstatement is no longer viable, e.g., strained relations; (4) damages and 10% attorney's fees in bad-faith dismissals. The reinstatement aspect of the Labor Arbiter's decision is IMMEDIATELY EXECUTORY even pending appeal — actual or payroll reinstatement at the employer's option — and wages received under payroll reinstatement need not be refunded even if the dismissal is later upheld (Garcia v. PAL).",
    k: ["Reinstatement + full backwages", "Separation pay in lieu (strained relations)", "LA reinstatement immediately executory pending appeal", "No refund of payroll-reinstatement wages (Garcia)"],
  },
  {
    id: "lab09", s: "labor", t: "hypo", topic: "Seafarer disability",
    q: "Seafarer Nilo was medically repatriated. The company doctor issued a 'Grade 10' assessment on day 250 without justifying any extension beyond 120 days. Nilo's own doctor found him permanently unfit; no third doctor was consulted. What disability benefits are due?",
    a: "Total and permanent disability benefits. The company-designated physician must issue a final and definitive assessment within 120 days, extendible to 240 only with sufficient justification; absent a timely, justified assessment, the seafarer's disability becomes total and permanent BY OPERATION OF LAW. The third-doctor rule presupposes a valid company assessment to contest; since none existed within the periods, non-referral does not defeat the claim.",
    k: ["120-day rule, 240 with justification", "No timely valid assessment → total permanent by operation of law", "Third-doctor referral presupposes a valid assessment", "Award: permanent total disability"],
  },
  {
    id: "lab10", s: "labor", t: "recall", topic: "Strike requisites",
    q: "State the grounds and procedural requisites of a lawful strike, and the liability rule for participants in an illegal strike.",
    a: "Grounds: only collective bargaining DEADLOCK and UNFAIR LABOR PRACTICE. Requisites: notice of strike with the NCMB (30-day cooling-off for deadlock; 15 for ULP — dispensed with in union-busting, though the strike vote remains); a strike vote by secret ballot approved by a majority of the union membership; report of results; and the 7-day strike ban after submission. Liability: union OFFICERS who knowingly participate in an illegal strike may be dismissed; ordinary MEMBERS only if they knowingly committed illegal acts, proven individually.",
    k: ["Grounds: deadlock or ULP only", "Cooling-off 30/15 days; strike vote; 7-day ban", "Union-busting dispenses with cooling-off only", "Officers dismissible; members need proof of individual illegal acts"],
  },
  {
    id: "lab11", s: "labor", t: "recall", topic: "Jurisdiction map",
    q: "Match the forum: (a) illegal dismissal with damages; (b) pure money claim of ₱4,800 without reinstatement; (c) CBA interpretation dispute; (d) inspection finding of wage underpayment in an ongoing employment; (e) NLRC decision review.",
    a: "(a) Labor Arbiter — termination disputes and claims arising from ER-EE relations. (b) DOLE Regional Director under Art. 129 (≤ ₱5,000, no reinstatement). (c) Voluntary Arbitrator — CBA interpretation/implementation; reviewable via Rule 43 to the CA. (d) DOLE Regional Director/Secretary under the Art. 128 visitorial power — any amount, existing ER-EE relationship. (e) Rule 65 certiorari to the Court of Appeals (St. Martin), then Rule 45 to the SC.",
    k: ["LA: termination + ER-EE money claims", "Art. 129 RD: ≤ ₱5k no reinstatement", "VA: CBA interpretation → Rule 43", "Art. 128 visitorial: any amount", "NLRC → Rule 65 CA (St. Martin)"],
  },
  {
    id: "lab12", s: "labor", t: "recall", topic: "OFW money claims",
    q: "An OFW with a 24-month contract was illegally dismissed after 6 months. What may she recover, and from whom?",
    a: "Salaries for the ENTIRE UNEXPIRED PORTION of the contract — 18 months — the '3-months-per-year' cap having been twice struck down as unconstitutional (Serrano; Sameer after RA 10022 re-enacted it), plus reimbursement of placement fees with interest, and damages/attorney's fees where warranted. The local recruitment agency is SOLIDARILY liable with the foreign employer, and the agency's corporate officers and directors are themselves solidarily liable under Sec. 10 of RA 8042 as amended.",
    k: ["Full unexpired portion (Serrano/Sameer)", "3-month cap unconstitutional", "Agency solidarily liable with principal", "Corporate officers/directors solidarily liable"],
  },
];

// Criminal Law — 15 items
export const CRIMINAL = [
  {
    id: "cri01", s: "criminal", t: "recall", topic: "Self-defense",
    q: "Enumerate the elements of self-defense and explain why unlawful aggression is indispensable.",
    a: "(1) UNLAWFUL AGGRESSION — an actual or imminent physical attack on life or limb; (2) reasonable necessity of the means employed to prevent or repel it (rational equivalence, not mathematical identity); (3) lack of sufficient provocation on the defender's part. Unlawful aggression is the sine qua non: without it there is nothing to prevent or repel, and neither complete nor incomplete self-defense can be appreciated. Once the aggression ceases, force used thereafter is retaliation, not defense.",
    k: ["Unlawful aggression: actual/imminent attack", "Reasonable necessity of means (rational equivalence)", "Lack of sufficient provocation", "Aggression ceased → retaliation, not defense"],
  },
  {
    id: "cri02", s: "criminal", t: "hypo", topic: "Treachery pleading",
    q: "The information charged Bino with murder 'attended by treachery,' without describing how the attack was carried out. Trial proved a sudden stab from behind. Bino was convicted of murder. He appeals the qualification. Rule.",
    a: "The conviction should be for homicide only, unless Bino waived the defect. Qualifying circumstances must be alleged as ULTIMATE FACTS — the factual averments showing how treachery attended the killing — not mere conclusions of law (People v. Solar). However, the accused must question the defective allegation by a motion to quash or for a bill of particulars; failure to do so waives the defect. Absent such waiver, treachery cannot qualify the killing though proved.",
    k: ["Qualifying circumstances alleged as ultimate facts (Solar)", "Naming 'treachery' alone is a legal conclusion", "Remedy: motion to quash/bill of particulars; silence waives", "Otherwise conviction is homicide"],
  },
  {
    id: "cri03", s: "criminal", t: "recall", topic: "Instigation vs. entrapment",
    q: "Distinguish instigation from entrapment and state the effect of each.",
    a: "In ENTRAPMENT, the criminal design originates in the mind of the accused, and law officers merely employ ways and means to trap him in flagrante — it is a valid means of arrest (the basis of buy-bust operations) and no defense. In INSTIGATION, the officers themselves induce or lure an otherwise innocent person into committing the crime, practically becoming co-principals — it is an absolutory cause resulting in ACQUITTAL because the accused had no criminal intent of his own.",
    k: ["Entrapment: design from accused; officers provide occasion; valid", "Instigation: officers implant the design; accused acquitted", "Buy-bust = entrapment", "Instigation is an absolutory cause"],
  },
  {
    id: "cri04", s: "criminal", t: "recall", topic: "ISLAW",
    q: "State how the minimum and maximum of an indeterminate sentence are fixed for RPC felonies, and name four classes of offenders excluded from the ISLAW.",
    a: "MAXIMUM: the penalty properly imposable under the RPC after appreciating attendant circumstances (the correct period of the prescribed penalty). MINIMUM: any period within the penalty NEXT LOWER IN DEGREE than that prescribed, at the court's discretion. Excluded (any four): those punished with death, reclusion perpetua, or life imprisonment; treason and related offenses; habitual delinquents; escapees; violators of conditional pardon; and those whose maximum term of imprisonment does not exceed one year.",
    k: ["Max = proper period after circumstances", "Min = anywhere in penalty next lower in degree", "Exclusions: RP/life/death, habitual delinquents, escapees, conditional-pardon violators, ≤1 year"],
  },
  {
    id: "cri05", s: "criminal", t: "hypo", topic: "Robbery with homicide",
    q: "Three men robbed a sari-sari store. As they fled, one shot and killed a pursuing bystander. The two others, unarmed, claim they never intended any killing. What crime/s and who are liable?",
    a: "A single special complex crime of ROBBERY WITH HOMICIDE. 'Homicide' is used generically — any killing committed by reason or on occasion of the robbery, before, during, or after it, and whoever the victim is. All conspirators in the robbery are liable for robbery with homicide UNLESS they clearly endeavored to prevent the killing; mere non-participation or being unarmed is not enough. The intent to rob preceded the killing, satisfying the composite crime.",
    k: ["Special complex crime, one penalty", "Any killing by reason/on occasion of robbery; any victim", "Intent to rob must precede the killing", "All robbers liable unless they tried to prevent it"],
  },
  {
    id: "cri06", s: "criminal", t: "recall", topic: "Theft vs. estafa",
    q: "A cashier pockets store receipts; a sales agent sells goods on consignment and absconds with the proceeds. Identify the crime of each and the doctrinal line between them.",
    a: "The cashier commits QUALIFIED THEFT: she has mere material or physical possession of the funds, and taking with grave abuse of confidence is theft, qualified. The consignment agent commits ESTAFA by misappropriation under Art. 315 1(b): he received the goods/proceeds in trust or on commission, acquiring JURIDICAL possession, with a duty to deliver or return. The dividing line is the character of possession — juridical possession (a right over the thing opposable even to the owner, transmitted by the trust) gives rise to estafa; merely physical custody, to theft.",
    k: ["Juridical possession → estafa 315 1(b)", "Material possession only → (qualified) theft", "Grave abuse of confidence qualifies theft", "Consignment/trust receipt = juridical possession"],
  },
  {
    id: "cri07", s: "criminal", t: "recall", topic: "BP 22 vs. estafa",
    q: "Distinguish BP 22 from estafa by postdated check, including the presumption of knowledge under BP 22.",
    a: "Estafa under Art. 315 2(d) is mala in se: deceit is essential — the check must be the efficient cause that induced the parting of money, issued prior to or simultaneous with the obligation; damage is an element. BP 22 is malum prohibitum: the mere issuance of a worthless check for value is punished; deceit and damage are immaterial. Knowledge of insufficiency is PRESUMED when the check is dishonored and the drawer fails to pay or arrange payment within FIVE banking days from WRITTEN notice of dishonor — no written notice, no presumption, and acquittal follows (civil liability may subsist). One act may violate both; prosecution for both is not double jeopardy.",
    k: ["Estafa: deceit as efficient cause + damage; check prior/simultaneous", "BP 22: malum prohibitum, mere issuance", "Presumption needs written notice + 5 banking days", "Both may be prosecuted; no double jeopardy"],
  },
  {
    id: "cri08", s: "criminal", t: "recall", topic: "RA 3019 Sec. 3(e)",
    q: "Enumerate the elements of violation of Section 3(e) of RA 3019.",
    a: "(1) The accused is a public officer discharging administrative, judicial, or official functions (or a private person in conspiracy); (2) he acted with manifest partiality, evident bad faith, or gross inexcusable negligence; and (3) his action caused undue injury to any party, including the government, OR gave any private party unwarranted benefits, advantage, or preference. The third element states two alternative modes — injury or unwarranted benefit — either suffices.",
    k: ["Public officer in official functions (private co-conspirators included)", "Manifest partiality / evident bad faith / gross inexcusable negligence", "Undue injury OR unwarranted benefit — alternative modes"],
  },
  {
    id: "cri09", s: "criminal", t: "hypo", topic: "Chain of custody",
    q: "In a buy-bust, officers marked and inventoried the shabu at the station with only the barangay captain present; no NPS or media representative attended, and the prosecution offered no explanation. The chemist testified. Convict or acquit?",
    a: "Acquit. Section 21 of RA 9165, as amended, requires the inventory and photographing immediately after seizure in the presence of the accused, an ELECTED PUBLIC OFFICIAL, AND a representative of the National Prosecution Service OR the media. Absence of a required insulating witness is excusable only if the prosecution PLEADS AND PROVES a justifiable ground AND the preserved integrity of the evidence; unexplained non-compliance is fatal because the corpus delicti itself becomes suspect.",
    k: ["Required witnesses: elected official + NPS or media", "Immediately after seizure; inventory + photos", "Saving clause needs pleaded justifiable grounds + preserved integrity", "Unexplained breach → acquittal"],
  },
  {
    id: "cri10", s: "criminal", t: "recall", topic: "VAWC — support and reach",
    q: "When is denial of financial support punishable under RA 9262, and can acts committed abroad be prosecuted here?",
    a: "Under Acharon v. People (en banc), denial of financial support constitutes economic/psychological violence only when it is WILLFUL or deliberate — done with intent to cause mental or emotional anguish; mere failure or inability to provide support is not a crime. And under AAA v. BBB, Philippine courts may take cognizance where the marital infidelity or abusive acts occurred abroad but the resulting psychological anguish is suffered by the wife or child in the Philippines — the anguish being an element committed here.",
    k: ["Denial of support punishable only if willful/deliberate (Acharon)", "Mere inability is not criminal", "Extraterritorial acts actionable if anguish suffered in PH (AAA v. BBB)"],
  },
  {
    id: "cri11", s: "criminal", t: "recall", topic: "Rape after RA 11648",
    q: "State the current age of sexual consent, the close-in-age exemption, and the two modes of committing rape.",
    a: "RA 11648 raised the age of sexual consent to below SIXTEEN (16): carnal knowledge of a child under 16 is statutory rape, where consent, resistance, and the victim's character are immaterial. Close-in-age exemption: consensual, non-abusive, non-exploitative acts where the victim is 13 to below 16 and the age difference is not more than three years. Modes: (1) rape by carnal knowledge (force, threat or intimidation; unconscious/deprived of reason; fraudulent machination or grave abuse of authority; statutory); (2) rape by sexual assault (object, instrument, or oral), carrying a lower penalty. Marital rape is recognized.",
    k: ["Consent age: below 16 (RA 11648)", "Close-in-age: 13–15 victim, ≤3-year gap, consensual & non-exploitative", "Two modes: carnal knowledge vs. sexual assault", "Statutory rape: consent immaterial; marital rape recognized"],
  },
  {
    id: "cri12", s: "criminal", t: "recall", topic: "Death of the accused",
    q: "The accused died while his conviction was on appeal. Effect on his criminal and civil liabilities?",
    a: "Under People v. Bayotas, death of the accused pending appeal extinguishes the criminal liability AND the civil liability ex delicto — the appeal is dismissed and the conviction set aside. However, civil liability predicated on OTHER sources of obligation (law, contract, quasi-contract, quasi-delict) survives and may be pursued in a separate civil action against the estate.",
    k: ["Criminal liability extinguished", "Civil liability ex delicto also extinguished", "Independent civil sources survive vs. the estate (Bayotas)"],
  },
  {
    id: "cri13", s: "criminal", t: "recall", topic: "Probation after appeal",
    q: "May an accused who appealed his conviction still apply for probation? State the rule and its codified exception.",
    a: "Generally no: filing an appeal and applying for probation are mutually exclusive; probation must be applied for within the period to appeal. EXCEPTION (Colinares, codified in RA 10707): when the trial court imposed a NON-probationable penalty and, on appeal taken solely to question that penalty, it is reduced to a probationable one, the accused may apply for probation based on the modified decision. Drug traffickers are disqualified, but one convicted of possession via a valid plea bargain may apply.",
    k: ["Appeal and probation mutually exclusive", "Exception: appeal solely to reduce penalty succeeds (Colinares/RA 10707)", "Apply within period to appeal", "Drug-trafficking disqualification; plea-bargained possession may qualify"],
  },
  {
    id: "cri14", s: "criminal", t: "recall", topic: "Complex vs. special complex",
    q: "Distinguish an Article 48 complex crime from a special complex (composite) crime, and give two examples of each.",
    a: "Art. 48 complex crimes are court-made combinations: a COMPOUND crime (a single act producing two or more grave/less grave felonies, e.g., one bullet killing two persons) or a COMPLEX CRIME PROPER (one offense as a necessary means to commit another, e.g., estafa through falsification of a public document) — penalized with the most serious crime's penalty in its maximum. Special complex crimes are fixed by the LAW itself as one indivisible offense with a specific penalty — e.g., robbery with homicide, rape with homicide, kidnapping with rape — and Art. 48 rules do not apply.",
    k: ["Compound: single act, multiple grave/less grave felonies", "Complex proper: necessary means", "Penalty: most serious in maximum", "Special complex: fixed by law (RwH, rape w/ homicide)"],
  },
  {
    id: "cri15", s: "criminal", t: "hypo", topic: "Minority — RA 9344",
    q: "Kiko, 15 years and 10 months old, stabbed a classmate dead after luring him to a secluded spot he had scouted the day before. Is Kiko criminally liable, and what process applies?",
    a: "Kiko is above 15 but below 18, so he is exempt UNLESS he acted WITH DISCERNMENT — and the planning, luring, and choice of a secluded spot show discernment (understanding of the wrongfulness and consequences). He is therefore criminally liable, but as a child in conflict with the law he is entitled to a privileged mitigating circumstance of minority (penalty one degree lower) and to AUTOMATIC SUSPENSION of sentence upon conviction while below 18 (extendible until 21), with diversion unavailable for so grave an offense.",
    k: ["15 below–18: exempt unless with discernment", "Discernment shown by manner/planning", "Privileged mitigating minority", "Automatic suspended sentence below 18 (until 21)"],
  },
];
