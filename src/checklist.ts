import type { SourceId } from './sources'

export type Section = {
  id: string
  title: string
  intro: string
  items: {
    id: string
    label: string
    guidance: string
    sources: SourceId[]
  }[]
}

export const sections: Section[] = [
  {
    id: 'financial',
    title: 'Financial transparency',
    intro:
      'Trace the candidate’s finances, business interests and campaign funding through public records.',
    items: [
      {
        id: 'published-salns',
        label: 'Published SALNs',
        guidance:
          'Look for the candidate’s Statement of Assets, Liabilities and Net Worth (SALN) for each year in public office. Record which years you could access.',
        sources: ['saln'],
      },
      {
        id: 'net-worth',
        label: 'Changes in declared net worth',
        guidance:
          'Compare assets and debts across dated SALNs. Check for changes in how assets were valued and any explanations the candidate gave.',
        sources: ['saln'],
      },
      {
        id: 'business-interests',
        label: 'Business interests and financial ties',
        guidance:
          'Read the business interests and financial connections section of each SALN. Note the company, the candidate’s role and when the relationship began.',
        sources: ['saln', 'sec'],
      },
      {
        id: 'company-ownership',
        label: 'Corporate and beneficial ownership',
        guidance:
          'Look for the company’s SEC General Information Sheet (GIS) and any accessible beneficial ownership records. Check who holds shares and who ultimately controls the company.',
        sources: ['sec'],
      },
      {
        id: 'linked-contracts',
        label: 'Government contracts with linked firms',
        guidance:
          'Match the company’s registered name to contract awards. Check whether the candidate’s connection to the firm overlapped with the award date.',
        sources: ['procurement', 'sec', 'philgeps'],
      },
      {
        id: 'potential-conflicts',
        label: 'Potential conflicts of interest',
        guidance:
          'Compare the candidate’s financial interests with decisions they could influence in office. Look for disclosures and records of when they stepped aside.',
        sources: ['procurement', 'saln', 'philgeps'],
      },
      {
        id: 'major-donors',
        label: 'Disclosure of major campaign donors',
        guidance:
          'Look for a dated list of contributors and amounts. Include the reported value of donated goods and services when comparing the largest donations.',
        sources: ['comelec'],
      },
      {
        id: 'campaign-soce',
        label: 'Campaign contributions and spending (SOCE)',
        guidance:
          'For past elections, look for a published Statement of Contributions and Expenditures (SOCE). Check the election year before comparing receipts and spending with campaign claims.',
        sources: ['comelec'],
      },
      {
        id: 'tax-disclosure',
        label: 'Voluntary tax disclosures',
        guidance:
          'Check whether the candidate has voluntarily shared evidence of tax compliance. Note the period it covers and keep private tax identifiers out of your notes.',
        sources: [],
      },
    ],
  },
  {
    id: 'independence',
    title: 'Political independence',
    intro:
      'Map family, party and business ties. A shared surname alone cannot establish a relationship.',
    items: [
      {
        id: 'dynasty',
        label: 'Political dynasty ties',
        guidance:
          'Use documented family relationships and election results to check whether relatives held office together or succeeded one another. Record the offices and dates.',
        sources: ['dynasties', 'comelec', 'senate', 'house'],
      },
      {
        id: 'elected-relatives',
        label: 'Relatives in elected office',
        guidance:
          'Check official biographies and election results for relatives who hold or previously held elected posts. Confirm the relationship and the constituency each represented.',
        sources: ['dynasties', 'comelec', 'senate', 'house'],
      },
      {
        id: 'appointed-relatives',
        label: 'Relatives in appointed positions',
        guidance:
          'Check appointment notices and agency directories for confirmed relatives. Record the role, appointing authority and term when available.',
        sources: ['foi'],
      },
      {
        id: 'party-switches',
        label: 'Changes in party membership',
        guidance:
          'Compare the party listed for each election with dated announcements of the candidate joining or leaving a party. Check whether a change was a temporary alliance.',
        sources: ['comelec'],
      },
      {
        id: 'endorsements',
        label: 'Political endorsements and affiliations',
        guidance:
          'Find the original announcement or full recording of an endorsement. Note who endorsed whom, when and for which race.',
        sources: [],
      },
      {
        id: 'political-business-ties',
        label: 'Business ties to other politicians',
        guidance:
          'Compare company filings and financial disclosures for shared ownership or board roles. Confirm that the people and dates match.',
        sources: ['sec', 'saln'],
      },
      {
        id: 'family-power',
        label: 'Concentration of power within the family',
        guidance:
          'Map which seats relatives held in the same area during each term. Count how many of the available seats they occupied at the same time.',
        sources: ['dynasties', 'comelec', 'dilg'],
      },
    ],
  },
  {
    id: 'integrity',
    title: 'Integrity and accountability',
    intro:
      'Check the latest outcome of each case. A complaint, a pending case or an audit observation alone does not establish guilt.',
    items: [
      {
        id: 'convictions',
        label: 'Criminal convictions',
        guidance:
          'Match the person and case number to a court judgment. Check whether the conviction became final or a later ruling changed the outcome.',
        sources: ['juris', 'supreme', 'courts'],
      },
      {
        id: 'pending-cases',
        label: 'Pending criminal or administrative cases',
        guidance:
          'Check the latest dated court or agency record for the case number, allegations and status. Include the candidate’s response and any subsequent dismissal.',
        sources: ['courts', 'ombudsman'],
      },
      {
        id: 'ombudsman-decisions',
        label: 'Ombudsman decisions',
        guidance:
          'Read any available order and identify what the Ombudsman decided about this individual. Check for reconsideration, appeal or reversal.',
        sources: ['juris', 'ombudsman', 'supreme'],
      },
      {
        id: 'sandiganbayan-decisions',
        label: 'Sandiganbayan decisions',
        guidance:
          'Find the Sandiganbayan ruling and read the outcome for the named candidate. Follow the case number through any later appeals.',
        sources: ['juris', 'courts', 'supreme'],
      },
      {
        id: 'election-rulings',
        label: 'Election violation records',
        guidance:
          'Look for Commission on Elections (COMELEC) or court rulings. Record the election, conduct at issue, decision and appeal status.',
        sources: ['juris', 'comelec', 'supreme'],
      },
      {
        id: 'audit-findings',
        label: 'COA audit findings',
        guidance:
          'Read Commission on Audit (COA) reports for the office and years served. Check management’s response, later follow-up and whether the report identifies the candidate personally.',
        sources: ['audits', 'coa'],
      },
      {
        id: 'unresolved-conflicts',
        label: 'Unresolved conflicts of interest',
        guidance:
          'Trace a documented concern through meeting minutes, disclosures and official decisions. Record any explanation, corrective action or unanswered question.',
        sources: ['ombudsman', 'coa', 'foi'],
      },
      {
        id: 'required-disclosures',
        label: 'Compliance with required disclosures',
        guidance:
          'Check which filings applied to the role and year. Verify compliance through dated receipts or official findings, since some filings may be unavailable online.',
        sources: ['comelec', 'foi'],
      },
    ],
  },
  {
    id: 'performance',
    title: 'Performance and competence',
    intro:
      'For candidates who have held public office, check the duties of each role and the results they could influence.',
    items: [
      {
        id: 'attendance',
        label: 'Attendance and participation',
        guidance:
          'Compare roll calls with the full session calendar. Read minutes for contributions and check how the body recorded official duties and excused absences.',
        sources: ['senate', 'house'],
      },
      {
        id: 'votes',
        label: 'Legislative voting history',
        guidance:
          'Find recorded votes in session journals. Note the bill version, date and whether the member voted for, voted against, abstained or was absent.',
        sources: ['senate', 'house'],
      },
      {
        id: 'legislation',
        label: 'Bills authored, sponsored and enacted',
        guidance:
          'Look up each bill number, confirm the candidate’s role and follow its status. For measures that became law, check the final text and law number.',
        sources: ['batasWatch', 'juris', 'senate', 'house'],
      },
      {
        id: 'committees',
        label: 'Committee performance',
        guidance:
          'Confirm committee assignments and dates. Review hearing records, attendance and reports to see which matters the candidate helped move forward.',
        sources: ['batasWatch', 'senate', 'house'],
      },
      {
        id: 'budget-use',
        label: 'Budget utilisation',
        guidance:
          'Compare the office’s available budget, funds committed and actual payments for the same period. Check what the spending delivered and why funds went unused.',
        sources: ['budget', 'audits', 'dbm', 'coa', 'dilg'],
      },
      {
        id: 'infrastructure',
        label: 'Completion of infrastructure projects',
        guidance:
          'Compare contract deadlines and costs with completion reports and actual opening dates. Confirm the office’s role in funding, approving or carrying out each project.',
        sources: ['bisto', 'philgeps', 'coa', 'dilg'],
      },
      {
        id: 'promises-kept',
        label: 'Delivery of past campaign promises',
        guidance:
          'Find the original promise and deadline, then compare them with enacted policies, budgets and completed work. Note partial delivery and delays.',
        sources: ['budget', 'dbm', 'coa'],
      },
      {
        id: 'service-outcomes',
        label: 'Improvements in public services',
        guidance:
          'Compare the same service measure before and during the term, such as clinic waiting times. Check whether the area covered or the counting method changed.',
        sources: ['statistics', 'foi'],
      },
      {
        id: 'competitive-bidding',
        label: 'Competition for public contracts',
        guidance:
          'Review bid notices, procurement methods, bidder counts and awards for similar contracts. Look for documented explanations for single bids or repeated winners.',
        sources: ['procurement', 'philgeps', 'coa'],
      },
      {
        id: 'experience',
        label: 'Qualifications and relevant experience',
        guidance:
          'Match published qualifications and past roles to records from the issuing schools, professional bodies or employers. Identify which responsibilities relate to the office sought.',
        sources: [],
      },
    ],
  },
  {
    id: 'openness',
    title: 'Transparency and open government',
    intro:
      'Try finding and using the records yourself. Look for evidence that people can scrutinise decisions and raise concerns.',
    items: [
      {
        id: 'voluntary-salns',
        label: 'Voluntary publication of SALNs',
        guidance:
          'Check the candidate’s own site and public announcements for SALNs they chose to release. Compare the years offered with their time in office.',
        sources: ['saln'],
      },
      {
        id: 'freedom-of-information',
        label: 'Support for Freedom of Information',
        guidance:
          'Look for votes, policies or public statements on Freedom of Information (FOI). Check how the office handled requests where response records are available.',
        sources: ['batasWatch', 'foi', 'senate', 'house'],
      },
      {
        id: 'open-budgets',
        label: 'Open budget and procurement data',
        guidance:
          'Look for actions the candidate took to publish budget and procurement records. Try tracing a budget item to a bid notice and contract award.',
        sources: ['betterLgu', 'procurement', 'dbm', 'philgeps', 'dilg'],
      },
      {
        id: 'office-spending',
        label: 'Publication of office expenses',
        guidance:
          'Check for regular spending reports that identify the period, amounts and purposes. Compare totals with the office’s audited accounts where possible.',
        sources: ['audits', 'salaries', 'coa', 'dilg'],
      },
      {
        id: 'published-votes',
        label: 'Publication of voting records',
        guidance:
          'See whether the legislator publishes or links to a voting record. Compare a sample of entries with official journals, including votes on amendments.',
        sources: ['senate', 'house'],
      },
      {
        id: 'progress-reports',
        label: 'Project progress reports',
        guidance:
          'Find dated updates that show the project’s budget, deadlines and work completed. Check whether reports cover delays and changes in scope.',
        sources: ['bisto', 'foi'],
      },
      {
        id: 'open-formats',
        label: 'Machine-readable open data',
        guidance:
          'Check whether the office offers data you can sort and analyse, such as CSV files. Try opening a dataset and finding its update date and column definitions.',
        sources: ['openData', 'dbm'],
      },
      {
        id: 'accessible-records',
        label: 'Accessible public records',
        guidance:
          'Try locating an older record on the office’s website. Check whether links work, text is searchable and instructions explain how to request missing documents.',
        sources: ['foi'],
      },
      {
        id: 'meeting-disclosures',
        label: 'Meetings with lobbyists and businesses',
        guidance:
          'Look for public calendars, visitor logs or minutes naming lobbyists and major business representatives. Check the dates, attendees and topics discussed.',
        sources: ['foi'],
      },
      {
        id: 'citizen-feedback',
        label: 'Public channels for reporting concerns',
        guidance:
          'Find the office’s complaint form, hotline or help desk. Check how a resident can track a report and when they can expect a response.',
        sources: [],
      },
    ],
  },
  {
    id: 'campaign',
    title: 'Campaign conduct',
    intro:
      'Compare campaign claims with original documents, full recordings and independent reporting.',
    items: [
      {
        id: 'debates',
        label: 'Participation in public debates',
        guidance:
          'Check organisers’ invitations, public schedules and full recordings. Note which debates the candidate attended and any explanations for absences.',
        sources: [],
      },
      {
        id: 'platform',
        label: 'Published policy platform',
        guidance:
          'Find the candidate’s dated platform and save the original link. Check how it explains the proposed actions, funding and responsibilities of the office.',
        sources: [],
      },
      {
        id: 'measurable-pledges',
        label: 'Measurable campaign commitments',
        guidance:
          'Pick a promise and identify its starting point, target, deadline and proposed funding. Note which public record could show whether the candidate delivered.',
        sources: [],
      },
      {
        id: 'campaign-funding',
        label: 'Sources of campaign funding',
        guidance:
          'Look for disclosures during the campaign covering personal funds, party support and donations of money, goods or services. Compare them with later filings when available.',
        sources: ['comelec'],
      },
      {
        id: 'credentials',
        label: 'Accuracy of claimed credentials',
        guidance:
          'Compare the exact wording of education, job and award claims with the issuing institution’s records. Check dates, completion status and any public clarifications.',
        sources: [],
      },
      {
        id: 'misinformation',
        label: 'Misinformation and public corrections',
        guidance:
          'Trace a disputed statement to its original context and check the evidence cited by independent fact-checkers. Record whether the candidate issued a correction and when.',
        sources: [],
      },
      {
        id: 'vote-buying',
        label: 'Vote-buying and other election complaints',
        guidance:
          'Check dated reports against COMELEC records and court decisions. Identify who was involved and whether any authority confirmed a violation.',
        sources: ['juris', 'comelec', 'supreme'],
      },
      {
        id: 'public-resources',
        label: 'Use of public resources in campaigning',
        guidance:
          'Compare campaign event records with official schedules, spending reports or vehicle logs. Check for findings about misuse and any response from the candidate.',
        sources: ['audits', 'comelec', 'coa', 'foi'],
      },
      {
        id: 'epal',
        label: 'Personal branding on public projects (epal)',
        guidance:
          'Verify the location and date of signage showing a candidate’s name, image or slogan. Check project records to establish who paid for the work and the sign.',
        sources: ['bisto', 'philgeps', 'dilg'],
      },
    ],
  },
  {
    id: 'commitments',
    title: 'Governance commitments',
    intro:
      'Ask candidates to make these pledges in public. Save their dated responses and check delivery separately after the election.',
    items: [
      {
        id: 'pledge-saln',
        label: 'Annual voluntary SALN publication',
        guidance:
          'Will the candidate voluntarily publish a SALN every year in office? Ask where and when residents can find it.',
        sources: [],
      },
      {
        id: 'pledge-interests',
        label: 'Full disclosure of business interests',
        guidance:
          'Will the candidate disclose all business interests, including indirect holdings? Ask how they will report changes during their term.',
        sources: [],
      },
      {
        id: 'pledge-recusal',
        label: 'Conflict disclosure and recusal',
        guidance:
          'Will the candidate disclose conflicts and step aside from decisions when necessary? Ask where the public can check those disclosures and recusals.',
        sources: [],
      },
      {
        id: 'pledge-open-contracts',
        label: 'Open contracting and procurement',
        guidance:
          'Will the candidate make procurement records public from planning through completion? Ask how residents can track bids, awards, contract changes and payments.',
        sources: [],
      },
      {
        id: 'pledge-whistleblowers',
        label: 'Whistleblower protection',
        guidance:
          'How will the candidate protect people who report wrongdoing? Ask about confidential reporting channels and safeguards against retaliation.',
        sources: [],
      },
      {
        id: 'pledge-no-branding',
        label: 'Ban on personal branding on public projects',
        guidance:
          'Will the candidate prohibit personal names, images and campaign slogans on taxpayer-funded projects? Ask who will monitor compliance and handle complaints.',
        sources: [],
      },
      {
        id: 'pledge-performance',
        label: 'Annual public performance reports',
        guidance:
          'Will the candidate publish yearly results against specific targets, including missed goals and spending? Ask for a publication date and venue.',
        sources: [],
      },
      {
        id: 'pledge-monitoring',
        label: 'Independent monitoring of promises',
        guidance:
          'Will the candidate let independent groups track campaign promises? Ask which records those groups can access and how often the office will release updates.',
        sources: [],
      },
    ],
  },
]
