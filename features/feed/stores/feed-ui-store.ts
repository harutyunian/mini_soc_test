import { makeAutoObservable } from 'mobx';

export type FeedTierUi = 'all' | 'free' | 'paid';

export class FeedUiStore {
  tier: FeedTierUi = 'all';

  constructor() {
    makeAutoObservable(this);
  }

  setTier(tier: FeedTierUi) {
    this.tier = tier;
  }
}

