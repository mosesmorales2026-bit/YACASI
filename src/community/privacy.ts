import {
  CommunityVisibility,
  GroupMember,
} from "../domain/gamification";

export interface CommunityPrivacySettings {
  visibility: CommunityVisibility;
  discoverableByEmail: boolean;
  allowGroupInvites: boolean;
  shareStreak: boolean;
  shareWeeklyProgress: boolean;
  allowDirectMessages: false;
}

export const defaultCommunityPrivacy:
  CommunityPrivacySettings = {
    visibility: "private",
    discoverableByEmail: false,
    allowGroupInvites: true,
    shareStreak: false,
    shareWeeklyProgress: false,
    allowDirectMessages: false,
  };

export function publicMemberView(
  member: GroupMember
) {
  return {
    alias: member.alias,
    shareStreak: member.shareStreak,
    shareWeeklyProgress:
      member.shareWeeklyProgress,
  };
}
