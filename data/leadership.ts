export interface LeadershipItem {
  title: string;
  organization: string;
  category: 'Military / Cadet Training' | 'Community Leadership' | 'Technical Volunteering';
  period?: string;
  description: string;
  highlights: string[];
  badge: string;
  iconName: string;
}

export const leadershipActivities: LeadershipItem[] = [
  {
    title: "National Cadet Corps (NCC) – 'C' Certificate",
    organization: "National Cadet Corps (NCC) India",
    category: "Military / Cadet Training",
    description: "Successfully completed rigorous multi-year training culminating in the prestigious NCC 'C' Certificate, instilling exceptional discipline, crisis decision-making, and high-stakes team synergy.",
    highlights: [
      "Earned the highest-level 'C' Certificate demonstrating exemplary discipline and physical endurance",
      "Trained in drill command, camp administration, fieldcraft, and emergency preparedness",
      "Developed high-accountability team coordination and situational leadership under demanding conditions"
    ],
    badge: "NCC 'C' Certificate",
    iconName: "Shield"
  },
  {
    title: "Community Service Event Leadership",
    organization: "Local Civic Outreach & Youth Initiatives",
    category: "Community Leadership",
    description: "Led and mobilized youth volunteer teams in organizing and executing high-impact community service events, relief distribution, and civic awareness campaigns.",
    highlights: [
      "Led a dedicated volunteer team to organize and coordinate community outreach programs in Varanasi",
      "Managed logistics, team volunteer assignments, and community resource distribution drives",
      "Fostered collaborative civic engagement, conflict resolution, and cross-functional problem solving"
    ],
    badge: "Team Leadership",
    iconName: "Users"
  },
  {
    title: "Volunteer Technical Developer",
    organization: "Local Non-Profit Organization",
    category: "Technical Volunteering",
    description: "Provided development and technical support for a local non-profit organization, designing and deploying software solutions to streamline community outreach and volunteer logistics.",
    highlights: [
      "Contributed engineering support to build the Volunteer Management Web Application",
      "Automated volunteer onboarding rosters and community drive activity tracking",
      "Applied full-stack software development skills for direct, measurable social impact"
    ],
    badge: "Social Impact Tech",
    iconName: "HeartHandshake"
  }
];
