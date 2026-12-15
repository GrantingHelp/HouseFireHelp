/* House Fire Help Network: guidance content.
 *
 * Edit the steps here. No other file needs to change.
 *
 * STATUS: sample content, adapted from the U.S. Fire Administration's
 * "After the Fire: Returning to Normal" booklet and American Red Cross home
 * fire guidance. NOT REVIEWED. Do not publish as advice until it is.
 *
 * How a step works:
 *   t     the action. Start with a verb.
 *   d     one or two sentences on how or why.
 *   p     1 puts it in "Do this first" (keep 3 to 5 per stage).
 *   w     only show it when the person's answers fit, e.g. { housing: 'renter' }.
 *         With no answer chosen, every step shows.
 *   r     resources to show under the step, by their name in RESOURCES,
 *         e.g. r: ['receipt-log']. One resource can sit under many steps.
 *
 * Local contacts live in LOCAL, so another area can use the same steps
 * with its own numbers. Write {redCross} in a step to insert one.
 */

window.HFH_CONTENT = {
  lastReviewed: null, // e.g. '2027-03-01' once reviewed. null shows "Not reviewed yet".

  sources: [
    'U.S. Fire Administration, "After the Fire: Returning to Normal"',
    'American Red Cross home fire guidance'
  ],

  // Starting area: St. Charles County, Missouri. Fill in real numbers before launch.
  LOCAL: {
    area: 'St. Charles County, Missouri',
    redCross: '[LOCAL RED CROSS NUMBER]'
  },

  // Google Form for feedback. Paste the form's share link here.
  feedbackFormUrl: '',

  /* Worksheets and in-depth guides.
   *
   * Worksheet:  { type: 'worksheet', title, digital: 'link', printable: 'link' }
   *   Shows as "Title: Digital download | Printable download".
   * Guide:      { type: 'guide', title, page: 'link to its page' }
   *   Shows as "In-depth guide: Title →". The guide's own page holds the
   *   printable version (start from guides/_template.html).
   *
   * Links can be files in the downloads/ folder (e.g. '/downloads/receipt-log.pdf')
   * or a full web address. Leave a link '' and it shows as "coming soon".
   */
  RESOURCES: {
    'first-night-sheet': { type: 'worksheet', title: 'First night sheet', digital: '', printable: '' },
    'contacts-sheet': { type: 'worksheet', title: 'Names, numbers and case numbers', digital: '', printable: '' },
    'loss-list': { type: 'worksheet', title: 'Room-by-room loss list', digital: '', printable: '' },
    'receipt-log': { type: 'worksheet', title: 'Receipt log', digital: '', printable: '' },
    'call-log': { type: 'worksheet', title: 'Call log', digital: '', printable: '' },
    'deadlines-sheet': { type: 'worksheet', title: 'Next steps and deadlines', digital: '', printable: '' },
    'insurance-guide': { type: 'guide', title: 'Working through an insurance claim', page: '' }
  },

  TABS: [
    { id: 'hours', label: 'First hours', title: 'The first hours', intro: 'Right now, focus on safety, a place to sleep and a few key calls.' },
    { id: 'week', label: 'First week', title: 'The first week', intro: 'Protect the home, start the paperwork and replace what you need day to day.' },
    { id: 'month', label: 'First month', title: 'The first month', intro: 'Document what was lost and work through insurance or other help.' },
    { id: 'months', label: 'Months after', title: 'The months after', intro: 'Rebuild or move, finish the paperwork, and look after yourselves.' }
  ],

  GROUPS: [
    { key: 'housing', label: 'Your home', opts: [['owner', 'I own'], ['renter', 'I rent']] },
    { key: 'insured', label: 'Insurance', opts: [['yes', 'Insured'], ['no', 'Not insured'], ['unsure', 'Not sure']] },
    { key: 'displaced', label: 'Can you stay there?', opts: [['yes', 'Can’t stay'], ['no', 'Can stay']] },
    { key: 'kids', label: 'Kids at home', opts: [['yes', 'Yes'], ['no', 'No']] },
    { key: 'pets', label: 'Pets', opts: [['yes', 'Yes'], ['no', 'No']] },
    { key: 'injured', label: 'Anyone hurt?', opts: [['yes', 'Yes'], ['no', 'No']] }
  ],

  ITEMS: {
    hours: [
      { p: 1, w: { injured: 'yes' }, t: 'Get medical care for burns or smoke breathing', d: 'Even if it seems minor. Tell responders about anyone who is coughing or short of breath.' },
      { p: 1, t: 'Stay out until the fire department says it is safe', d: 'Floors and walls can be weaker than they look.' },
      { p: 1, w: { displaced: 'yes' }, t: 'Find a safe place to sleep tonight', d: 'The American Red Cross can help with shelter, food, clothing and medicine: {redCross}.' },
      { p: 1, w: { insured: 'yes' }, r: ['contacts-sheet'], t: 'Call your insurance company', d: 'Ask what they want you to do first, and write down the claim number, the number your insurer gives this fire.' },
      { p: 1, w: { insured: 'unsure' }, t: 'Find out if you have insurance', d: 'Check email for a policy or bill, or ask your bank or landlord. Renters insurance is easy to forget you have.' },
      { w: { housing: 'renter' }, t: 'Tell your landlord about the fire', d: 'Ask who is securing the building and how to reach them.' },
      { w: { housing: 'owner' }, t: 'Tell your mortgage lender', d: 'They need to know, and it starts the paperwork early.' },
      { w: { pets: 'yes' }, t: 'Find and comfort your pets', d: 'Frightened animals may bite or scratch. Have a vet check them for smoke, which is hard to spot.' },
      { w: { kids: 'yes' }, t: 'Keep things simple for the kids tonight', d: 'A familiar adult, a comfort item and a short, honest explanation help most.' },
      { r: ['first-night-sheet'], t: 'Let family know you are safe', d: 'One text to one person who can tell everyone else saves you dozens of calls.' },
      { r: ['receipt-log'], t: 'Start keeping every receipt', d: 'Food, clothes, gas, a hotel. Your insurer or your taxes may need them later.' },
      { w: { insured: 'no' }, t: 'Ask about community help', d: 'The American Red Cross, the Salvation Army, churches and county offices can help when there is no insurance.' }
    ],
    week: [
      { p: 1, t: 'Secure the home', d: 'Board up doors and windows if needed, and tell the police the home is empty.' },
      { p: 1, w: { insured: 'yes' }, t: 'Ask your insurer the cleanup questions', d: 'Who pays for cleaning, which restoration companies they trust, and get every estimate in writing.' },
      { p: 1, t: 'Replace your ID first', d: 'A driver’s license or state ID makes replacing everything else easier.' },
      { w: { displaced: 'yes', insured: 'yes' }, t: 'Ask whether your policy pays for temporary housing', d: 'Many policies help with living costs while you can’t live at home. Ask what counts and how to submit it.' },
      { w: { housing: 'renter' }, t: 'Check your lease about rent', d: 'Ask your landlord what happens to rent while the unit can’t be lived in.' },
      { t: 'Leave the utilities alone', d: 'Don’t turn water, power or gas back on yourself. The fire department or utility company does that.' },
      { t: 'Throw out food, medicine and makeup exposed to heat, smoke or water', d: 'Take photos first, for your records.' },
      { t: 'Report lost credit and debit cards', d: 'Call each card company and ask for replacements.' },
      { t: 'Handle burnt money gently', d: 'Wrap each bill or piece in plastic wrap and ask your bank how to exchange it.' },
      { w: { kids: 'yes' }, t: 'Tell the school', d: 'Teachers and counselors can help with supplies, rides and a little patience.' }
    ],
    month: [
      { p: 1, r: ['loss-list'], t: 'List what was lost, room by room', d: 'Use photos, old receipts and bank statements. It is slow, so do one room at a time.' },
      { p: 1, r: ['call-log'], t: 'Keep a call log', d: 'For every call: the date, who you spoke to and what they said. It settles disagreements later.' },
      { p: 1, w: { insured: 'yes' }, r: ['insurance-guide'], t: 'Work through the claim with your adjuster', d: 'The adjuster is the person your insurer sends to decide what the claim pays. Ask how they value your home and belongings, and what paperwork they still need.' },
      { w: { insured: 'no' }, t: 'Follow up with community programs', d: 'Ask each group what they can cover and whether they work together, so you aren’t asking twice.' },
      { t: 'Clean what can be saved carefully', d: 'Soot and dirty water can be health hazards. Smoke and water can damage things the fire didn’t touch.' },
      { w: { pets: 'yes' }, t: 'Keep pets out until cleanup is done', d: 'Soot and debris are hard on paws and lungs.' },
      { t: 'Notice how you are sleeping and feeling', d: 'Stress, worry and trouble sleeping are common after a fire. A counselor can help.' }
    ],
    months: [
      { p: 1, t: 'Ask about tax help for fire losses', d: 'An accountant or the IRS can tell you whether your losses qualify for anything.' },
      { p: 1, r: ['deadlines-sheet'], t: 'Plan the rebuild or the move', d: 'Get written estimates and keep copies of everything you sign.' },
      { w: { displaced: 'yes' }, r: ['deadlines-sheet'], t: 'Know when temporary housing ends', d: 'Ask for the end date in writing and plan a month ahead.' },
      { t: 'Replace the rest of your documents', d: 'Titles, deeds, wills, medical records, warranties and old tax records.' },
      { w: { kids: 'yes' }, t: 'Check in with the kids again', d: 'Some children show stress weeks or months later. That is normal and worth talking about.' },
      { t: 'Tell us what you wish you had known', d: 'Your answers shape what the next family sees first.' }
    ]
  },

  // "I know someone who was" page.
  SUPPORT_FIRST: [
    { t: 'Offer one specific thing', d: '"Can I bring dinner Tuesday?" is easier to say yes to than "Let me know if you need anything."' },
    { t: 'Ask before you drop off donations', d: 'They may have nowhere to store things yet. Gift cards for groceries, gas or a big-box store are often the most useful.' },
    { t: 'Help with a place to sleep or a ride', d: 'A spare room, a car to borrow or a phone charger can matter more than anything else in the first days.' }
  ],
  SUPPORT: [
    { title: 'This week', items: ['Bring meals, do laundry, or watch the kids or pets for an afternoon.', 'Sit with them while they make calls to the insurer or landlord, and take notes.', 'Start a shared list of what they need so friends don’t double up.'] },
    { title: 'In the months after', items: ['Keep checking in. Help often stops after the first week, when the hard paperwork starts.', 'Help them list lost belongings, one room at a time.', 'Go with them the first time they return to the house.'] },
    { title: 'What to avoid', items: ['Asking for details of the fire before they offer them.', 'Dropping off clothes or furniture without asking first.', 'Saying “it could have been worse” or “everything happens for a reason.” Just listening helps more.'] }
  ]
};
