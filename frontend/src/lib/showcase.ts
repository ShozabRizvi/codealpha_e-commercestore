import type { UserInfo } from '../store/useStore';

export const createShowcaseUser = (): UserInfo => ({
  _id: 'koda-showcase-visitor',
  name: 'Showcase Visitor',
  email: 'visitor@koda.demo',
  isAdmin: false,
  token: 'local-showcase-session',
});
