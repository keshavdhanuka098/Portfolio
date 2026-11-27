export type AchievementStatus = 'FINALIST' | 'PARTICIPANT';

export interface Achievement {
  id: string;
  title: string;
  status: AchievementStatus;
  venue: string;
  organizer?: string;
  description: string;
  featured?: boolean;
}

// Statuses are exactly as stated on the CV. Finalist means finalist, not winner.
export const achievements: Achievement[] = [
  {
    id: 'hackyard',
    title: 'Hackyard Build 2026',
    status: 'FINALIST',
    venue: 'IIT Guwahati',
    description:
      'Selected as a finalist in a national-level hackathon; built and presented a working prototype under tight time constraints.',
    featured: true,
  },
  {
    id: 'hackforge',
    title: 'Hackforge — SRIJAN 2026',
    status: 'FINALIST',
    venue: 'Jadavpur University',
    organizer: 'CodeClub JUSL',
    description:
      'Top finalist in a competitive 24-hour hackathon, recognized for technical execution, creativity and problem-solving.',
  },
  {
    id: 'iitkgp',
    title: 'National Hackathon',
    status: 'PARTICIPANT',
    venue: 'IIT Kharagpur',
    description:
      'Participated in a national-level hackathon, collaborating on rapid prototyping and solution development.',
  },
];
