import { TEST_USER } from './test-users';

export const ENV = {
  baseURL: 'https://portal.servers.com',
  loginEmail: process.env.TEST_EMAIL ?? TEST_USER.login,
  loginPassword: process.env.TEST_PASSWORD ?? TEST_USER.password,
};

