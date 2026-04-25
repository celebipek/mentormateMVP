import { create } from 'zustand';
import { initialProfile, initialTopics, skills } from '../data/mock';
import { MentorshipRequest, Topic, UserProfile } from '../types/domain';

type AppState = {
  isAuthenticated: boolean;
  loginError: string | null;
  profile: UserProfile;
  topics: Topic[];
  mentorshipRequests: MentorshipRequest[];
  login: (id: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;
  toggleHelpful: (topicId: string) => void;
  addComment: (topicId: string, body: string) => void;
  requestMentorship: (topicId: string) => void;
  updateMentorshipRequest: (request: MentorshipRequest) => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: false,
  loginError: null,
  profile: initialProfile,
  topics: initialTopics,
  mentorshipRequests: [],
  login: (id, password) => {
    const success = id.trim() === 'celebi' && password === 'celebi123';
    set({
      isAuthenticated: success,
      loginError: success ? null : 'ID veya şifre hatalı. Tekrar deneyin.',
    });
    return success;
  },
  logout: () => set({ isAuthenticated: false }),
  updateProfile: (profile) => set({ profile }),
  toggleHelpful: (topicId) =>
    set((state) => ({
      topics: state.topics.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              isHelpful: !topic.isHelpful,
              helpfulCount: topic.isHelpful ? topic.helpfulCount - 1 : topic.helpfulCount + 1,
            }
          : topic,
      ),
    })),
  addComment: (topicId, body) => {
    const { profile } = get();
    const trimmed = body.trim();
    if (!trimmed) {
      return;
    }

    set((state) => ({
      topics: state.topics.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              comments: [
                ...topic.comments,
                {
                  id: `comment-${Date.now()}`,
                  authorName: `${profile.firstName} ${profile.lastName}`,
                  body: trimmed,
                  createdAt: 'Şimdi',
                },
              ],
            }
          : topic,
      ),
    }));
  },
  requestMentorship: (topicId) => {
    const topic = get().topics.find((item) => item.id === topicId);
    if (!topic || topic.hasRequestedMentorship) {
      return;
    }

    const primarySkill = get().profile.skills[0]?.name ?? skills[0].name;
    const request: MentorshipRequest = {
      id: `request-${Date.now()}`,
      topicId,
      requesterName: topic.authorName,
      requesterTitle: topic.primarySkill,
      requesterNote: topic.body,
      packageTopic: topic.title,
      feeRange: 'Saatlik 750 TL - 1.250 TL arası müzakerede',
      duration: '4 haftalık paket, haftada 1 görüşme',
      schedule: 'Hafta içi 20:00 sonrası veya cumartesi öğleden sonra',
      meetingType: 'Online görüşme',
      status: 'Yeni',
    };

    set((state) => ({
      mentorshipRequests: [request, ...state.mentorshipRequests],
      topics: state.topics.map((item) =>
        item.id === topicId
          ? {
              ...item,
              hasRequestedMentorship: true,
              mentorshipRequestCount: item.mentorshipRequestCount + 1,
              primarySkill,
            }
          : item,
      ),
    }));
  },
  updateMentorshipRequest: (request) =>
    set((state) => ({
      mentorshipRequests: state.mentorshipRequests.map((item) =>
        item.id === request.id ? request : item,
      ),
    })),
}));
