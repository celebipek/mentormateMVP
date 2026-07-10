import { create } from 'zustand';
import { initialProfile, initialTopics, skills } from '../data/mock';
import { MentorshipRequest, Topic, UserProfile } from '../types/domain';

type AuthUser = {
  id: string;
  password: string;
  profile: UserProfile;
};

type AppState = {
  isAuthenticated: boolean;
  loginError: string | null;
  authNotice: string | null;
  profile: UserProfile;
  registeredUsers: AuthUser[];
  topics: Topic[];
  mentorshipRequests: MentorshipRequest[];
  login: (id: string, password: string) => boolean;
  register: (input: { id: string; password: string; firstName: string; lastName: string }) => boolean;
  continueWithGoogle: () => void;
  requestPasswordReset: (id: string) => boolean;
  clearAuthFeedback: () => void;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;
  toggleHelpful: (topicId: string) => void;
  addComment: (topicId: string, body: string) => void;
  requestMentorship: (topicId: string) => void;
  updateMentorshipRequest: (request: MentorshipRequest) => void;
};

const demoUser: AuthUser = {
  id: 'celebi',
  password: 'celebi123',
  profile: initialProfile,
};

const googleProfile: UserProfile = {
  ...initialProfile,
  id: 'google-demo',
  firstName: 'Google',
  lastName: 'Kullanıcı',
  nickname: 'googleuser',
  title: 'Google ile giriş yapan mentor adayı',
};

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: false,
  loginError: null,
  authNotice: null,
  profile: initialProfile,
  registeredUsers: [demoUser],
  topics: initialTopics,
  mentorshipRequests: [],
  login: (id, password) => {
    const normalizedId = id.trim().toLowerCase();
    const user = get().registeredUsers.find((item) => item.id.toLowerCase() === normalizedId);
    const success = Boolean(user && user.password === password);

    set({
      isAuthenticated: success,
      profile: success && user ? user.profile : get().profile,
      loginError: success ? null : 'ID veya şifre hatalı. Tekrar deneyin.',
      authNotice: null,
    });

    return success;
  },
  register: ({ id, password, firstName, lastName }) => {
    const normalizedId = id.trim();
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (!normalizedId || !password || !cleanFirstName || !cleanLastName) {
      set({ loginError: 'Kayıt için tüm alanları doldurun.', authNotice: null });
      return false;
    }

    if (password.length < 6) {
      set({ loginError: 'Şifre en az 6 karakter olmalı.', authNotice: null });
      return false;
    }

    const exists = get().registeredUsers.some((user) => user.id.toLowerCase() === normalizedId.toLowerCase());
    if (exists) {
      set({ loginError: 'Bu kullanıcı ID zaten kayıtlı.', authNotice: null });
      return false;
    }

    const profile: UserProfile = {
      ...initialProfile,
      id: normalizedId,
      firstName: cleanFirstName,
      lastName: cleanLastName,
      nickname: normalizedId,
      title: 'mentorMate üyesi',
      bio: 'Mentorluk almak ve deneyim paylaşmak için mentorMate kullanıyor.',
      skills: [skills[0]],
    };

    set((state) => ({
      registeredUsers: [...state.registeredUsers, { id: normalizedId, password, profile }],
      isAuthenticated: true,
      profile,
      loginError: null,
      authNotice: null,
    }));

    return true;
  },
  continueWithGoogle: () =>
    set({
      isAuthenticated: true,
      profile: googleProfile,
      loginError: null,
      authNotice: null,
    }),
  requestPasswordReset: (id) => {
    const normalizedId = id.trim().toLowerCase();
    const exists = get().registeredUsers.some((user) => user.id.toLowerCase() === normalizedId);

    set({
      loginError: exists ? null : 'Bu ID ile kayıtlı kullanıcı bulunamadı.',
      authNotice: exists ? 'Şifre sıfırlama bağlantısı demo olarak oluşturuldu.' : null,
    });

    return exists;
  },
  clearAuthFeedback: () => set({ loginError: null, authNotice: null }),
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
