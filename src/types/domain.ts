export type Skill = {
  id: string;
  name: string;
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  nickname: string;
  title: string;
  bio: string;
  location: string;
  skills: Skill[];
};

export type Comment = {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
};

export type Topic = {
  id: string;
  authorName: string;
  authorNickname: string;
  primarySkill: string;
  title: string;
  body: string;
  createdAt: string;
  helpfulCount: number;
  mentorshipRequestCount: number;
  comments: Comment[];
  isHelpful: boolean;
  hasRequestedMentorship: boolean;
};

export type MentorshipRequest = {
  id: string;
  topicId: string;
  requesterName: string;
  requesterTitle: string;
  requesterNote: string;
  packageTopic: string;
  feeRange: string;
  duration: string;
  schedule: string;
  meetingType: string;
  status: 'Yeni' | 'Müzakere' | 'Kabul edildi';
};
