import { nandaPortalApi } from '../generated/nandaPortalApi';

enum Tag {
  ticket = 'ticket',
}

nandaPortalApi.enhanceEndpoints({
  addTagTypes: Object.values(Tag),
  // endpoints: {
  //   ticketsControllerGetTickets: {
  //     providesTags: [Tag.ticket, { type: Tag.ticket, id: 'LIST' }],
  //   },
  // },
});
