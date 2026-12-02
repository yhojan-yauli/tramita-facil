��ในการตั้งค่าความเป็นส่วนตัวเกี่ยวกับโฆษณาของ Chromeความเป็นส่วนตัวเกี่ยวกับโฆษณาบน Chrome ที่เพิ่มมากขึ้นChrome บันทึกหัวข้อที่คุณสนใจโดยพิจารณาจากประวัติการท่องเว็บล่าสุด เว็บไซต์ที่คุณเข้าชมยังระบุสิ่งที่คุณชื่นชอบได้ด้วย เว็บไซต์อาจขอข้อมูลนี้ในภายหลังเพื่อแสดงโฆษณาที่ปรับตามโปรไฟล์ของผู้ใช้ โดยคุณเลือกได้ว่าจะให้ใช้หัวข้อหรือเว็บไซต์ใดในการแสดงโฆษณาแก่คุณข้อมูลเพิ่มเติมเกี่ยวกับโฆษณาใน Chromeโฆษณาที่เป็นประโยชน์มากขึ้นเว็บไซต์ต่างๆ สามารถขอข้อมูลจาก Chrome เพื่อใช้ในการปรับเปลี่ยนโฆษณาที่คุณเห็นให้เหมาะกับคุณChrome บันทึกหัวข้อที่คุณสนใจโดยพิจารณาจากประวัติการท่องเว็บล่าสุดนอกจากนี้ เว็บไซต์ที่คุณเข้าชมยังระบุสิ่งที่คุณชอบโดยอิงจากกิจกรรมที่คุณทำในเว็บไซต์ได้ด้วย ตัวอย่างเช่น หากคุณเข้าชมเว็บไซต์ที่ขายรองเท้าวิ่งระยะไกล เว็บไซต์นั้นอาจเข้าใจว่าคุณสนใจการวิ่งมาราธอนเว็บไซต์ที่คุณเข้าชมอาจขอข้อมูลนี้ในภายหลัง ไม่ว่าจะเป็นข้อมูลเกี่ยวกับหัวข้อโฆษณาหรือโฆษณาที่แนะนำโดยเว็บไซต์ที่คุณเคยเข้าชมChrome จะลบหัวข้อและเว็บไซต์ที่แนะนำโฆษณาออกโดยอัตโนมัติภายใน 30 วัน หรือคุณจะบล็อกบางหัวข้อและเว็บไซต์ที่คุณไม่ชอบก็ได้การวัดประสิทธิภาพของโฆษณาเว็บไซต์ที่คุณเข้าชมสามารถขอข้อมูลจาก Chrome เพื่อช่วยวัดประสิทธิภาพของโฆษณา Chrome อนุญาตให้เว็บไซต์รวบรวมข้อมูลบางประเภทได้ เช่น คุณซื้อสินค้าหลังจากเข้าชมเว็บไซต์หรือไม่หัวข้อจะอิงตามประวัติการท่องเว็บล่าสุด และเว็บไซต์จะใช้ข้อมูลดังกล่าวเพื่อแสดงโฆษณาที่ปรับตามโปรไฟล์ของผู้ใช้ให้แก่คุณทั้งยังปกป้องตัวตนของคุณไปพร้อมกันด้วยหัวข้อโฆษณาเป็นเพียงหนึ่งในหลายอย่างที่เว็บ�sApp group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
    },
  })
  async delete({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'DELETE',
      url: `/api/${session}/groups/${id}`,
    });
  }

  @Tool('groups-leave', {
    title: 'Leave group',
    description: 'Leave a WhatsApp group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async leave({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/leave`,
    });
  }

  @Tool('groups-get-picture', {
    title: 'Get group picture',
    description: 'Get the group profile picture URL',
    inputSchema: GroupPictureInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getPicture({
    session,
    id,
    ...query
  }: z.infer<typeof GroupPictureInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/picture`,
      params: query,
    });
  }

  @Tool('groups-set-picture', {
    title: 'Set group picture',
    description: 'Set the group profile picture',
    inputSchema: GroupSetPictureInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async setPicture({
    session,
    id,
    ...body
  }: z.infer<typeof GroupSetPictureInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/picture`,
      data: body,
    });
  }

  @Tool('groups-delete-picture', {
    title: 'Delete group picture',
    description: 'Remove the group profile picture',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
    },
  })
  async deletePicture({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'DELETE',
      url: `/api/${session}/groups/${id}/picture`,
    });
  }

  @Tool('groups-set-description', {
    title: 'Set group description',
    description: 'Update the group description',
    inputSchema: GroupDescriptionInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setDescription({
    session,
    id,
    ...body
  }: z.infer<typeof GroupDescriptionInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/description`,
      data: body,
    });
  }

  @Tool('groups-set-subject', {
    title: 'Set group subject',
    description: 'Update the group name/subject',
    inputSchema: GroupSubjectInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setSubject({
    session,
    id,
    ...body
  }: z.infer<typeof GroupSubjectInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/subject`,
      data: body,
    });
  }

  @Tool('groups-get-info-admin-only', {
    title: 'Get info-admin-only setting',
    description: 'Get whether only admins can edit group info',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getInfoAdminOnly({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
    });
  }

  @Tool('groups-set-info-admin-only', {
    title: 'Set info-admin-only setting',
    description:
      'Allow only admins to edit group info (title, description, photo)',
    inputSchema: GroupAdminOnlyInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setInfoAdminOnly({
    session,
    id,
    ...body
  }: z.infer<typeof GroupAdminOnlyInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
      data: body,
    });
  }

  @Tool('groups-get-messages-admin-only', {
    title: 'Get messages-admin-only setting',
    description: 'Get whether only admins can send messages in the group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMessagesAdminOnly({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
    });
  }

  @Tool('groups-set-messages-admin-only', {
    title: 'Set messages-admin-only setting',
    description: 'Allow only admins to send messages in the group',
    inputSchema: GroupAdminOnlyInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setMessagesAdminOnly({
    session,
    id,
    ...body
  }: z.infer<typeof GroupAdminOnlyInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
      data: body,
    });
  }

  @Tool('groups-get-membership-approval', {
    title: 'Get membership approval setting',
    description:
      'Get whether admin approval is required for users requesting to join the group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMembershipApproval({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/settings/security/membership-approval`,
    });
  }

  @Tool('groups-set-membership-approval', {
    title: 'Set membership approval setting',
    description:
      'Enable or disable admin approval for users requesting to join the group',
    inputSchema: GroupMembershipApprovalInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setMembershipApproval({
    session,
    id,
    ...body
  }: z.infer<typeof GroupMembershipApprovalInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/settings/security/membership-approval`,
      data: body,
    });
  }

  @Tool('groups-get-member-share-history', {
    title: 'Get member share history setting',
    description:
      'Get whether all members or only admins can share message history with new members',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMemberShareHistory({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
    });
  }

  @Tool('groups-set-member-share-history', {
    title: 'Set member share history setting',
    description:
      'Allow all members or only admins to share message history with new members',
    inputSchema: GroupMemberShareHistoryInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setMemberShareHistory({
    session,
    id,
    ...body
  }: z.infer<typeof GroupMemberShareHistoryInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
      data: body,
    });
  }

  @Tool('groups-get-join-requests', {
    title: 'Get pending requests to join the group',
    description: 'Get pending requests to join the group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getJoinRequests({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/participants/join-requests`,
    });
  }

  @Tool('groups-approve-join-requests', {
    title: 'Approve pending requests to join the group',
    description: 'Approve pending requests to join the group',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async approveJoinRequests({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/participants/join-requests/approve`,
      data: body,
    });
  }

  @Tool('groups-reject-join-requests', {
    title: 'Reject pending requests to join the group',
    description: 'Reject pending requests to join the group',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async rejectJoinRequests({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/participants/join-requests/reject`,
      data: body,
    });
  }

  @Tool('groups-get-invite-code', {
    title: 'Get group invite code',
    description: 'Get the invite code for a group',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getInviteCode({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/invite-code`,
    });
  }

  @Tool('groups-revoke-invite-code', {
    title: 'Revoke group invite code',
    description: 'Invalidate the current invite code and generate a new one',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
    },
  })
  async revokeInviteCode({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/invite-code/revoke`,
    });
  }

  @Tool('groups-get-participants', {
    title: 'Get group participants',
    description: 'Get the list of group participants with roles',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getParticipants({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/participants/v2`,
    });
  }

  @Tool('groups-get-member-tags', {
    title: 'Get group member tags',
    description:
      'Get the tags participants set for themselves in the group. Only members with a tag are listed.',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMemberTags({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/participants/v2/tags`,
    });
  }

  @Tool('groups-get-member-tag', {
    title: 'Get group member tag',
    description:
      'Get the member tag of one participant in the group. Returns tag: null when the participant has no tag.',
    inputSchema: GroupParticipantIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMemberTag({
    session,
    id,
    participantId,
  }: z.infer<typeof GroupParticipantIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/participants/v2/tags/${participantId}`,
    });
  }

  @Tool('groups-get-my-member-tag', {
    title: 'Get my group member tag',
    description:
      'Get your own member tag in the group. Returns tag: null when you have no tag.',
    inputSchema: GroupIdInput,
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async getMyMemberTag({ session, id }: z.infer<typeof GroupIdInput>) {
    return this.textRequest({
      method: 'GET',
      url: `/api/${session}/groups/${id}/participants/v2/tags/my`,
    });
  }

  @Tool('groups-set-my-member-tag', {
    title: 'Set my group member tag',
    description:
      'Set your own member tag in the group (2-30 characters). Empty or null tag removes it.',
    inputSchema: GroupMemberTagInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  })
  async setMyMemberTag({
    session,
    id,
    ...body
  }: z.infer<typeof GroupMemberTagInput>) {
    return this.textRequest({
      method: 'PUT',
      url: `/api/${session}/groups/${id}/participants/v2/tags/my`,
      data: body,
    });
  }

  @Tool('groups-add-participants', {
    title: 'Add participants',
    description: 'Add participants to a group',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async addParticipants({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/participants/add`,
      data: body,
    });
  }

  @Tool('groups-remove-participants', {
    title: 'Remove participants',
    description: 'Remove participants from a group',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
    },
  })
  async removeParticipants({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/participants/remove`,
      data: body,
    });
  }

  @Tool('groups-promote-to-admin', {
    title: 'Promote to admin',
    description: 'Promote participants to group admin',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async promoteToAdmin({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/admin/promote`,
      data: body,
    });
  }

  @Tool('groups-demote-to-user', {
    title: 'Demote to user',
    description: 'Demote admin participants back to regular users',
    inputSchema: GroupParticipantsInput,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  })
  async demoteToUser({
    session,
    id,
    ...body
  }: z.infer<typeof GroupParticipantsInput>) {
    return this.textRequest({
      method: 'POST',
      url: `/api/${session}/groups/${id}/admin/demote`,
      data: body,
    });
  }
}
