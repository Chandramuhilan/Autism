export const sampleChild = {
  id: 1,
  name: 'Arjun Kumar',
  age: 4,
  gender: 'Male',
  dob: '2022-03-15',
  avatar: '👦',
  screeningStatus: 'Completed',
  riskLevel: 'Medium',
  riskScore: 68,
  therapyCompletion: 45,
  lastScreening: '2026-02-10',
  nextFollowUp: '2026-03-15',
};

export const doctorProfile = {
  id: 1,
  name: 'Dr. Priya Sharma',
  specialization: 'Pediatric Neurologist',
  hospital: 'Apollo Children\'s Hospital',
  avatar: '👩‍⚕️',
  experience: '12 years',
  email: 'dr.priya@apollo.com',
};

export const screeningQuestions = [
  { id: 1, question: 'Does the child make eye contact when called by name?', category: 'Eye Contact' },
  { id: 2, question: 'Does the child point at objects to show interest?', category: 'Social Interaction' },
  { id: 3, question: 'Does the child respond to their name being called?', category: 'Social Interaction' },
  { id: 4, question: 'Does the child engage in pretend play (e.g., feeding a doll)?', category: 'Social Interaction' },
  { id: 5, question: 'Does the child repeat words or phrases excessively?', category: 'Speech' },
  { id: 6, question: 'Does the child have difficulty with changes in routine?', category: 'Repetitive Behavior' },
  { id: 7, question: 'Does the child spin objects or line up toys repeatedly?', category: 'Repetitive Behavior' },
  { id: 8, question: 'Does the child use gestures such as waving goodbye?', category: 'Communication' },
  { id: 9, question: 'Does the child show unusual reactions to sounds or textures?', category: 'Sensory' },
  { id: 10, question: 'Does the child have difficulty making friends or playing with other children?', category: 'Social Interaction' },
];

export const behavioralMarkers = {
  eyeContact: 40,
  speechDelay: 70,
  socialInteraction: 60,
  repetitiveBehavior: 50,
  sensoryResponse: 55,
  communication: 45,
};

export const therapyPlans = [
  {
    id: 1,
    name: 'Speech Therapy',
    icon: '🗣️',
    frequency: '3 sessions/week',
    progress: 60,
    improvement: 25,
    sessions: [
      { week: 'Week 1', completed: true, notes: 'Initial assessment completed' },
      { week: 'Week 2', completed: true, notes: 'Vowel sounds practice' },
      { week: 'Week 3', completed: true, notes: 'Two-word phrases introduced' },
      { week: 'Week 4', completed: false, notes: 'Sentence formation exercises' },
      { week: 'Week 5', completed: false, notes: 'Conversational practice' },
      { week: 'Week 6', completed: false, notes: 'Social language skills' },
    ],
  },
  {
    id: 2,
    name: 'Occupational Therapy',
    icon: '🧩',
    frequency: '2 sessions/week',
    progress: 40,
    improvement: 18,
    sessions: [
      { week: 'Week 1', completed: true, notes: 'Fine motor assessment' },
      { week: 'Week 2', completed: true, notes: 'Hand-eye coordination exercises' },
      { week: 'Week 3', completed: false, notes: 'Sensory integration activities' },
      { week: 'Week 4', completed: false, notes: 'Daily living skills practice' },
      { week: 'Week 5', completed: false, notes: 'Writing & drawing exercises' },
      { week: 'Week 6', completed: false, notes: 'Advanced motor planning' },
    ],
  },
  {
    id: 3,
    name: 'Social Skills Training',
    icon: '🤝',
    frequency: '2 sessions/week',
    progress: 35,
    improvement: 15,
    sessions: [
      { week: 'Week 1', completed: true, notes: 'Baseline social assessment' },
      { week: 'Week 2', completed: false, notes: 'Turn-taking activities' },
      { week: 'Week 3', completed: false, notes: 'Emotion recognition games' },
      { week: 'Week 4', completed: false, notes: 'Group play scenarios' },
      { week: 'Week 5', completed: false, notes: 'Peer interaction practice' },
      { week: 'Week 6', completed: false, notes: 'Social story exercises' },
    ],
  },
];

export const chatHistory = [
  { id: 1, sender: 'parent', message: 'Hello Doctor, I wanted to discuss Arjun\'s screening results.', time: '10:30 AM' },
  { id: 2, sender: 'doctor', message: 'Hello! I\'ve reviewed the AI screening report. The risk level is moderate. Let\'s discuss the behavioral markers.', time: '10:32 AM' },
  { id: 3, sender: 'parent', message: 'Yes, I noticed the speech delay score was high. What can we do about it?', time: '10:35 AM' },
  { id: 4, sender: 'doctor', message: 'I recommend starting speech therapy 3 times a week. Early intervention shows excellent results. I\'ve added it to the therapy plan.', time: '10:38 AM' },
  { id: 5, sender: 'parent', message: 'Thank you. Should we also consider occupational therapy?', time: '10:40 AM' },
  { id: 6, sender: 'doctor', message: 'Yes, given the sensory response scores, OT would be beneficial. I\'ll include it in the care plan along with social skills training.', time: '10:42 AM' },
];

export const progressData = [
  { month: 'Sep', riskScore: 78, therapyAdherence: 30, improvement: 10 },
  { month: 'Oct', riskScore: 74, therapyAdherence: 45, improvement: 18 },
  { month: 'Nov', riskScore: 72, therapyAdherence: 55, improvement: 25 },
  { month: 'Dec', riskScore: 70, therapyAdherence: 60, improvement: 32 },
  { month: 'Jan', riskScore: 68, therapyAdherence: 65, improvement: 40 },
  { month: 'Feb', riskScore: 65, therapyAdherence: 70, improvement: 45 },
];

export const therapyReminders = [
  { id: 1, therapy: 'Speech Therapy', date: '2026-02-25', time: '10:00 AM', status: 'upcoming' },
  { id: 2, therapy: 'Occupational Therapy', date: '2026-02-26', time: '2:00 PM', status: 'upcoming' },
  { id: 3, therapy: 'Social Skills Training', date: '2026-02-27', time: '11:00 AM', status: 'upcoming' },
  { id: 4, therapy: 'Speech Therapy', date: '2026-02-28', time: '10:00 AM', status: 'scheduled' },
];

export const aiAssistantResponses = {
  parent: [
    { q: 'What does the risk score mean?', a: 'Your child\'s risk score of 68% indicates a moderate likelihood of autism spectrum traits. This is not a diagnosis but suggests further professional evaluation is recommended. The score is based on behavioral markers observed during screening.' },
    { q: 'What therapy activities can I do at home?', a: 'Great question! Here are some activities:\n\n1. **Eye Contact Games**: Play peek-a-boo or use bubbles to encourage eye tracking\n2. **Social Play**: Engage in turn-taking games like rolling a ball back and forth\n3. **Speech Practice**: Read picture books together and name objects\n4. **Sensory Activities**: Play with different textures like sand, water, or playdough\n5. **Routine Building**: Create a visual schedule with pictures for daily activities' },
    { q: 'How often should screening be done?', a: 'Regular screening is recommended every 3-6 months during early intervention. This helps track progress and adjust therapy plans accordingly. Your next screening is scheduled for March 2026.' },
    { q: 'Is my child\'s progress normal?', a: 'Every child progresses at their own pace. Based on the data, Arjun is showing positive improvement trends across all therapy areas. The therapy adherence rate of 70% is good, and behavioral metrics show steady improvement over the past 6 months.' },
  ],
  doctor: [
    { q: 'Summarize patient profile', a: '**Patient: Arjun Kumar (Age 4)**\n\nRisk Score: 68% (Moderate)\n\nKey Markers:\n- Eye Contact: 40% (Below threshold)\n- Speech Delay: 70% (Significant)\n- Social Interaction: 60% (Moderate concern)\n- Repetitive Behavior: 50% (Mild concern)\n\nTherapy Status: Active in Speech, OT, and Social Skills\nAdherence Rate: 70%\nOverall Improvement: 45% over 6 months' },
    { q: 'Highlight high-risk markers', a: '**High-Risk Markers Identified:**\n\n🔴 Speech Delay: 70% - Most concerning, requires intensive speech therapy\n🟠 Social Interaction: 60% - Moderate concern, social skills training ongoing\n🟡 Sensory Response: 55% - Mild concern, addressed through OT\n🟡 Repetitive Behavior: 50% - Monitoring through behavioral therapy\n🔴 Eye Contact: 40% - Below threshold, needs focused intervention' },
    { q: 'Suggest treatment adjustments', a: 'Based on current progress data:\n\n1. **Increase Speech Therapy** to 4 sessions/week given the 70% speech delay marker\n2. **Add ABA Therapy** for targeted behavioral interventions\n3. **Introduce Group Sessions** for social skills as the child shows readiness\n4. **Parent Training Program** to reinforce therapy at home\n5. **Re-evaluate** sensory integration approach - current OT shows moderate improvement' },
  ],
};

export const upcomingAppointments = [
  { id: 1, doctor: 'Dr. Priya Sharma', date: '2026-03-01', time: '10:00 AM', type: 'Follow-up' },
  { id: 2, doctor: 'Dr. Rahul Mehta', date: '2026-03-10', time: '2:00 PM', type: 'Speech Assessment' },
];
