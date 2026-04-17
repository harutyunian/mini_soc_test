import { makeAutoObservable } from 'mobx';

const DEFAULT_USER_ID = '550e8400-e29b-41d4-a716-446655440000';

export class AuthStore {
  userId: string;

  constructor(initialUserId?: string) {
    this.userId = initialUserId ?? process.env.EXPO_PUBLIC_USER_ID ?? DEFAULT_USER_ID;
    makeAutoObservable(this);
  }

  setUserId(id: string) {
    this.userId = id;
  }
}
