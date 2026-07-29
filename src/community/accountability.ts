import {
  AccountabilityGroup,
  GroupMember,
} from "../domain/gamification";

export function canJoinGroup(input: {
  group: AccountabilityGroup;
  members: GroupMember[];
  learnerId: string;
}): boolean {
  if (
    input.members.some(
      (member) =>
        member.learnerId === input.learnerId
    )
  ) {
    return false;
  }

  return (
    input.group.visibility ===
      "invite_only" &&
    input.members.length <
      input.group.maxMembers
  );
}

export function createSafeGroupInvite(input: {
  groupId: string;
  inviterLearnerId: string;
  expiresAt: string;
}) {
  return {
    inviteId: `invite:${input.groupId}:${Date.now()}`,
    groupId: input.groupId,
    inviterLearnerId:
      input.inviterLearnerId,
    expiresAt: input.expiresAt,
    singleUse: true,
    revealsMemberEmails: false,
  };
}
