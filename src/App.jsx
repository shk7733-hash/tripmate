import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { loadAppState } from './data/store.js';

function SetupReadyView() {
  const [status, setStatus] = useState('loading');
  const [tripCount, setTripCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const checkStorage = () => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const state = loadAppState();
      setTripCount(state.trips.length);
      setStatus(state.trips.length === 0 ? 'empty' : 'ready');
    } catch (err) {
      setErrorMsg(err.message || '정보를 불러오는 중 문제가 생겼어요.');
      setStatus('error');
    }
  };

  useEffect(() => {
    checkStorage();
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-header-title">함께여행</h1>
        <span className="badge">1차 준비 완료</span>
      </header>

      <main className="app-main">
        <section className="card card-mint">
          <strong>프로젝트 기본 환경이 준비되었어요.</strong>
          <span>
            모바일 가로 375px 기준 화면과 파스텔 민트·다크 차콜(`#222222`) 스타일이 적용되었습니다.
          </span>
        </section>

        {status === 'loading' && (
          <section className="state-box" aria-live="polite">
            <p>저장된 여행 정보를 불러오는 중이에요...</p>
          </section>
        )}

        {status === 'error' && (
          <section className="state-box state-box-error" role="alert">
            <p>{errorMsg}</p>
            <button type="button" className="btn" onClick={checkStorage}>
              다시 불러오기
            </button>
          </section>
        )}

        {status === 'empty' && (
          <section className="state-box">
            <p>아직 저장된 여행이 없어요. 다음 단계에서 화면들을 연결할 예정이에요.</p>
            <button type="button" className="btn btn-primary" onClick={checkStorage}>
              저장소 다시 확인하기
            </button>
          </section>
        )}

        {status === 'ready' && (
          <section className="card">
            <span className="emphasis-value">저장된 여행 {tripCount}건</span>
            <button type="button" className="btn btn-primary" onClick={checkStorage}>
              저장소 다시 확인하기
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<SetupReadyView />} />
    </Routes>
  );
}
