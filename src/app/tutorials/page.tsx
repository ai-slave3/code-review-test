const tutorials = [
  {
    id: 1,
    title: 'Node.js CLI 도구 만들기',
    description: 'commander.js를 사용해 나만의 커맨드라인 도구를 만들어봅니다. npm에 배포까지 해봅니다.',
    category: 'Node.js',
    level: '초급',
    duration: '2시간',
    topics: ['commander.js', 'chalk', 'npm 배포', 'bin 설정'],
    color: 'green',
  },
  {
    id: 2,
    title: 'REST API 서버 구축',
    description: 'Express.js로 완전한 CRUD REST API를 구축하고 MongoDB와 연동합니다.',
    category: 'Node.js',
    level: '초급',
    duration: '3시간',
    topics: ['Express.js', 'MongoDB', 'Mongoose', 'REST 설계'],
    color: 'green',
  },
  {
    id: 3,
    title: '실시간 채팅 앱',
    description: 'Socket.io와 Electron으로 실시간 채팅 데스크톱 앱을 만듭니다.',
    category: 'Electron',
    level: '중급',
    duration: '4시간',
    topics: ['Socket.io', 'IPC 통신', '실시간 메시징', 'UI 구현'],
    color: 'cyan',
  },
  {
    id: 4,
    title: '마크다운 에디터',
    description: 'Electron으로 실용적인 마크다운 에디터를 만듭니다. 실시간 프리뷰와 파일 저장 기능 포함.',
    category: 'Electron',
    level: '중급',
    duration: '3시간',
    topics: ['파일 시스템', 'marked.js', '실시간 프리뷰', '메뉴 구현'],
    color: 'cyan',
  },
  {
    id: 5,
    title: '시스템 모니터 앱',
    description: 'CPU, 메모리, 디스크 사용량을 모니터링하는 데스크톱 앱을 만듭니다.',
    category: 'Electron',
    level: '중급',
    duration: '4시간',
    topics: ['os 모듈', '시스템 트레이', 'Chart.js', '실시간 업데이트'],
    color: 'cyan',
  },
  {
    id: 6,
    title: 'JWT 인증 시스템',
    description: 'Node.js에서 JWT를 이용한 완전한 인증 시스템을 구현합니다.',
    category: 'Node.js',
    level: '중급',
    duration: '3시간',
    topics: ['jsonwebtoken', 'bcrypt', '미들웨어', '리프레시 토큰'],
    color: 'green',
  },
  {
    id: 7,
    title: 'Electron 앱 자동 업데이트',
    description: 'electron-updater를 사용해 앱 자동 업데이트 기능을 구현합니다.',
    category: 'Electron',
    level: '고급',
    duration: '2시간',
    topics: ['electron-updater', 'GitHub Releases', '코드 서명', '업데이트 UI'],
    color: 'cyan',
  },
  {
    id: 8,
    title: '스크린샷 캡처 앱',
    description: 'Electron의 desktopCapturer API로 스크린샷 캡처 앱을 만듭니다.',
    category: 'Electron',
    level: '고급',
    duration: '3시간',
    topics: ['desktopCapturer', '전역 단축키', '이미지 처리', '클립보드'],
    color: 'cyan',
  },
  {
    id: 9,
    title: 'GraphQL API 구축',
    description: 'Apollo Server로 GraphQL API를 구축하고 Node.js 백엔드와 통합합니다.',
    category: 'Node.js',
    level: '고급',
    duration: '4시간',
    topics: ['Apollo Server', 'GraphQL 스키마', 'Resolver', 'DataLoader'],
    color: 'green',
  },
]

const getLevelColor = (level: string) => {
  switch (level) {
    case '초급':
      return 'bg-green-100 text-green-800'
    case '중급':
      return 'bg-amber-100 text-amber-800'
    case '고급':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getCategoryColor = (category: string) => {
  return category === 'Node.js' ? 'border-green-500' : 'border-cyan-500'
}

const getTopicColor = (color: string) => {
  return color === 'green' ? 'bg-green-500' : 'bg-cyan-500'
}

export default function TutorialsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-600 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4">📖</span>
            <h1 className="text-4xl md:text-5xl font-bold">튜토리얼</h1>
          </div>
          <p className="text-xl text-amber-100 max-w-2xl">
            프로젝트 기반 학습으로 실전 경험을 쌓으세요. 초급부터 고급까지 다양한 튜토리얼을 제공합니다.
          </p>
        </div>
      </section>

      {/* Filter Info */}
      <section className="py-8 px-4 bg-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-sm text-gray-600">Node.js</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
              <span className="text-sm text-gray-600">Electron</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor('초급')}`}>초급</span>
            <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor('중급')}`}>중급</span>
            <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor('고급')}`}>고급</span>
          </div>
        </div>
      </section>

      {/* Tutorials Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <div
                key={tutorial.id}
                className={`bg-white rounded-xl shadow-md overflow-hidden border-l-4 ${getCategoryColor(tutorial.category)} card-hover`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getLevelColor(tutorial.level)}`}>
                      {tutorial.level}
                    </span>
                    <span className="text-sm text-gray-500">{tutorial.duration}</span>
                  </div>

                  <h3 className="text-xl font-semibold mb-2 text-slate-800">
                    {tutorial.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    {tutorial.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {tutorial.topics.map((topic, index) => (
                      <span
                        key={index}
                        className={`${getTopicColor(tutorial.color)} text-white text-xs px-2 py-1 rounded`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-sm font-medium text-gray-500">
                      {tutorial.category}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                      시작하기
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">추천 학습 경로</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <span className="text-2xl mr-2">🟢</span>
                Node.js 개발자 경로
              </h3>
              <ol className="space-y-3">
                <li className="flex items-center">
                  <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
                  <span>CLI 도구 만들기 (초급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                  <span>REST API 서버 구축 (초급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">3</span>
                  <span>JWT 인증 시스템 (중급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">4</span>
                  <span>GraphQL API 구축 (고급)</span>
                </li>
              </ol>
            </div>

            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <span className="text-2xl mr-2">⚡</span>
                Electron 개발자 경로
              </h3>
              <ol className="space-y-3">
                <li className="flex items-center">
                  <span className="bg-cyan-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
                  <span>마크다운 에디터 (중급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-cyan-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                  <span>실시간 채팅 앱 (중급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-cyan-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">3</span>
                  <span>시스템 모니터 앱 (중급)</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-cyan-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">4</span>
                  <span>스크린샷 캡처 앱 (고급)</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
