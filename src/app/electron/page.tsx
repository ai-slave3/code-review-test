const chapters = [
  {
    id: 1,
    title: 'Electron 소개',
    description: 'Electron의 기본 개념과 아키텍처를 이해합니다.',
    topics: [
      'Electron이란?',
      'Chromium + Node.js',
      '메인 vs 렌더러 프로세스',
      '프로젝트 구조',
    ],
    icon: '⚡',
  },
  {
    id: 2,
    title: '첫 번째 앱 만들기',
    description: '간단한 Electron 앱을 처음부터 만들어봅니다.',
    topics: [
      '프로젝트 설정',
      'BrowserWindow 생성',
      'HTML/CSS 로딩',
      '개발자 도구 사용',
    ],
    icon: '🛠️',
  },
  {
    id: 3,
    title: 'IPC 통신',
    description: '메인과 렌더러 프로세스 간 통신을 배웁니다.',
    topics: [
      'ipcMain과 ipcRenderer',
      '양방향 통신',
      'contextBridge',
      'preload 스크립트',
    ],
    icon: '🔗',
  },
  {
    id: 4,
    title: '네이티브 기능',
    description: 'OS 네이티브 기능을 활용하는 방법을 학습합니다.',
    topics: [
      '시스템 트레이',
      '알림 (Notification)',
      '메뉴와 단축키',
      '파일 다이얼로그',
    ],
    icon: '💻',
  },
  {
    id: 5,
    title: '데이터 저장',
    description: '로컬 데이터 저장 방법을 알아봅니다.',
    topics: [
      'electron-store',
      'SQLite 연동',
      '설정 파일 관리',
      '데이터 암호화',
    ],
    icon: '💾',
  },
  {
    id: 6,
    title: '앱 배포',
    description: '완성된 앱을 배포하는 방법을 배웁니다.',
    topics: [
      'electron-builder',
      '코드 서명',
      '자동 업데이트',
      '플랫폼별 빌드',
    ],
    icon: '🚀',
  },
]

const codeExample = `// main.js - 메인 프로세스
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});`

const famousApps = [
  { name: 'VS Code', description: 'Microsoft의 코드 에디터', icon: '💻' },
  { name: 'Slack', description: '팀 협업 메신저', icon: '💬' },
  { name: 'Discord', description: '게이머를 위한 커뮤니케이션', icon: '🎮' },
  { name: 'Figma Desktop', description: '디자인 협업 도구', icon: '🎨' },
  { name: 'Notion', description: '올인원 워크스페이스', icon: '📝' },
  { name: 'Postman', description: 'API 개발 도구', icon: '📮' },
]

export default function ElectronPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4">⚡</span>
            <h1 className="text-4xl md:text-5xl font-bold">Electron</h1>
          </div>
          <p className="text-xl text-cyan-100 max-w-2xl">
            웹 기술(JavaScript, HTML, CSS)로 크로스 플랫폼 데스크톱 애플리케이션을 구축하세요.
          </p>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-12 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">기본 구조</h2>
          <div className="bg-slate-800 rounded-lg p-6 overflow-x-auto">
            <pre className="text-cyan-400 text-sm md:text-base">
              <code>{codeExample}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Famous Apps */}
      <section className="py-12 px-4 bg-slate-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8 text-slate-800">
            Electron으로 만들어진 유명 앱들
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {famousApps.map((app) => (
              <div
                key={app.name}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl block mb-2">{app.icon}</span>
                <h3 className="font-semibold text-slate-800">{app.name}</h3>
                <p className="text-xs text-gray-500">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            학습 커리큘럼
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-cyan-500 card-hover"
              >
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">{chapter.icon}</span>
                  <div>
                    <span className="text-sm text-gray-500">Chapter {chapter.id}</span>
                    <h3 className="text-xl font-semibold text-slate-800">{chapter.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{chapter.description}</p>
                <ul className="space-y-2">
                  {chapter.topics.map((topic, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <svg className="w-4 h-4 text-cyan-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Electron 아키텍처
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4 text-cyan-400">메인 프로세스</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">•</span>
                  앱의 생명주기 관리
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">•</span>
                  네이티브 OS 기능 접근
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">•</span>
                  BrowserWindow 인스턴스 생성
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">•</span>
                  Node.js API 전체 접근 가능
                </li>
              </ul>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4 text-green-400">렌더러 프로세스</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  웹 페이지 UI 렌더링
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  각 BrowserWindow마다 별도 프로세스
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  보안상 제한된 환경
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  IPC로 메인 프로세스와 통신
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            추가 리소스
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://www.electronjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">공식 문서</h3>
              <p className="text-gray-600 text-sm">Electron 공식 가이드와 API 레퍼런스</p>
            </a>
            <a
              href="https://github.com/electron/electron"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">GitHub 저장소</h3>
              <p className="text-gray-600 text-sm">소스 코드와 이슈 트래킹</p>
            </a>
            <a
              href="https://www.electronforge.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">Electron Forge</h3>
              <p className="text-gray-600 text-sm">Electron 앱 빌드 도구</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
