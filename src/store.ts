import { makeAutoObservable } from "mobx";

class AuthStore {
  isAuth = false;

  constructor() {
    makeAutoObservable(this);
  }

  login() {
    this.isAuth = true;
  }

  logout() {
    this.isAuth = false;
  }
}

export const authStore = new AuthStore();
