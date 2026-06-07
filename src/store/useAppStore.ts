import { useCallback, useEffect, useState } from "react";
import type { AppState, Match, MeetingIdea, UserProfile } from "@/types";
import {
  accountToAppState,
  appStateToAccount,
  findUserById,
  getSessionUserId,
  loginUser,
  logoutUser,
  registerUser,
  updateUserAccount,
} from "@/store/authStorage";

const defaultState: AppState = {
  userId: null,
  email: null,
  profile: null,
  myIdea: null,
  passedIds: [],
  matches: [],
};

function loadInitialState(): AppState {
  const userId = getSessionUserId();
  if (!userId) return defaultState;
  const user = findUserById(userId);
  if (!user) return defaultState;
  return accountToAppState(user);
}

function persist(state: AppState) {
  if (!state.userId || !state.email) return;
  const account = appStateToAccount(state.userId, state.email, {
    profile: state.profile,
    myIdea: state.myIdea,
    passedIds: state.passedIds,
    matches: state.matches,
  });
  if (account) updateUserAccount(account);
}

export function useAppStore() {
  const [state, setState] = useState<AppState>(loadInitialState);

  useEffect(() => {
    persist(state);
  }, [state]);

  const register = useCallback((email: string, password: string) => {
    const user = registerUser(email, password);
    setState(accountToAppState(user));
    return user;
  }, []);

  const login = useCallback((email: string, password: string) => {
    const user = loginUser(email, password);
    setState(accountToAppState(user));
    return user;
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setState(defaultState);
  }, []);

  const setProfile = useCallback((profile: UserProfile) => {
    setState((s) => ({ ...s, profile }));
  }, []);

  const setMyIdea = useCallback((myIdea: MeetingIdea) => {
    setState((s) => ({ ...s, myIdea }));
  }, []);

  const passIdea = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      passedIds: [...s.passedIds, id],
    }));
  }, []);

  const likeIdea = useCallback((idea: MeetingIdea, isMutual: boolean) => {
    setState((s) => {
      const next: AppState = {
        ...s,
        passedIds: [...s.passedIds, idea.id],
      };

      if (isMutual) {
        const match: Match = {
          id: `match-${idea.id}-${Date.now()}`,
          idea,
          messages: [],
          matchedAt: new Date().toISOString(),
        };
        next.matches = [...s.matches, match];
      }

      return next;
    });
  }, []);

  const sendMessage = useCallback((matchId: string, senderId: string, text: string) => {
    setState((s) => ({
      ...s,
      matches: s.matches.map((m) =>
        m.id === matchId
          ? {
              ...m,
              messages: [
                ...m.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderId,
                  text,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : m,
      ),
    }));
  }, []);

  const setTastyFeedback = useCallback((matchId: string, value: boolean) => {
    setState((s) => ({
      ...s,
      matches: s.matches.map((m) =>
        m.id === matchId ? { ...m, tastyFeedback: value } : m,
      ),
    }));
  }, []);

  const isAuthenticated = state.userId !== null;

  return {
    ...state,
    isAuthenticated,
    register,
    login,
    logout,
    setProfile,
    setMyIdea,
    passIdea,
    likeIdea,
    sendMessage,
    setTastyFeedback,
  };
}

export type AppStore = ReturnType<typeof useAppStore>;
