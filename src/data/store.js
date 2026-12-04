/**
 * 1차 브라우저 저장소(localStorage) 전용 데이터 관리 모듈
 * 추후 2차에서 Firebase 연동으로 교체할 수 있도록 모든 읽기/쓰기를 이곳에 모읍니다.
 */

const STORAGE_KEY = 'hamkke_travel_app_v1';

const DEFAULT_STATE = {
  auth: {
    isLoggedIn: false,
    isSimulation: true,
    user: null,
  },
  activeTripId: null,
  trips: [],
  pendingDraft: null,
};

function safeParse(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_STATE };
    }
    return {
      ...DEFAULT_STATE,
      ...parsed,
      auth: {
        ...DEFAULT_STATE.auth,
        ...(parsed.auth || {}),
      },
      trips: Array.isArray(parsed.trips) ? parsed.trips : [],
    };
  } catch (error) {
    throw new Error('저장된 여행 정보를 불러오지 못했어요.');
  }
}

export function saveAppState(nextState) {
  try {
    const serialized = JSON.stringify(nextState);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return nextState;
  } catch (error) {
    throw new Error('여행 정보를 기기에 저장하지 못했어요.');
  }
}

export function getTrips() {
  return loadAppState().trips;
}

export function getAuthState() {
  return loadAppState().auth;
}

export function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ...DEFAULT_STATE };
  } catch (error) {
    throw new Error('저장된 정보를 초기화하지 못했어요.');
  }
}
