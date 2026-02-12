import { userManagementPortalApi } from '../generated/userManagementPortalApi';

enum Tag {
  user = 'user',
  users = 'users',
}

userManagementPortalApi.enhanceEndpoints({
  addTagTypes: Object.values(Tag),
  endpoints: {
    usersControllerPatchUser: {
      invalidatesTags: (res, error, { id }) => [{ type: Tag.user, id }],
    },
    usersControllerGetUser: {
      providesTags: (res) => [Tag.user, { type: Tag.user, id: res?.data?.userId }],
    },
    usersControllerCreateUser: {
      invalidatesTags: [{ type: Tag.users, id: 'list' }],
    },
    organizationsControllerGetOrganizationUsers: {
      providesTags: (res) => [
        Tag.users,
        { type: Tag.users, id: 'list' },
        ...(res?.data?.map(({ userId }) => ({ type: Tag.user, id: userId })) ?? []),
      ],
    },
  },
});
