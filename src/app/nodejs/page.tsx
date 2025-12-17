const chapters = [
  {
    id: 1,
    title: 'Node.js 소개',
    description: 'Node.js가 무엇인지, 왜 사용하는지 알아봅니다.',
    topics: [
      'Node.js란?',
      'V8 엔진의 이해',
      '설치 및 환경 설정',
      '첫 번째 Node.js 프로그램',
    ],
    icon: '📚',
  },
  {
    id: 2,
    title: '핵심 모듈',
    description: 'Node.js의 내장 모듈들을 학습합니다.',
    topics: [
      'fs (파일 시스템)',
      'path (경로 처리)',
      'http (HTTP 서버)',
      'events (이벤트 에미터)',
    ],
    icon: '🧱',
  },
  {
    id: 3,
    title: '비동기 프로그래밍',
    description: '콜백, Promise, async/await를 마스터합니다.',
    topics: [
      '이벤트 루프 이해하기',
      '콜백 패턴',
      'Promise와 async/await',
      '에러 핸들링',
    ],
    icon: '⚡',
  },
  {
    id: 4,
    title: 'npm 패키지 관리',
    description: 'npm 생태계를 활용하는 방법을 배웁니다.',
    topics: [
      'package.json 이해',
      '의존성 관리',
      '유용한 패키지들',
      '나만의 패키지 배포',
    ],
    icon: '📦',
  },
  {
    id: 5,
    title: 'Express.js',
    description: '가장 인기 있는 웹 프레임워크를 배웁니다.',
    topics: [
      '라우팅',
      '미들웨어',
      'REST API 구축',
      '에러 처리와 검증',
    ],
    icon: '🚂',
  },
  {
    id: 6,
    title: '데이터베이스 연동',
    description: 'MongoDB, MySQL 등과의 연동 방법을 학습합니다.',
    topics: [
      'MongoDB + Mongoose',
      'MySQL + Sequelize',
      'ORM/ODM 패턴',
      '쿼리 최적화',
    ],
    icon: '🗄️',
  },
]

const codeExample = `// 간단한 HTTP 서버 만들기
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, Node.js!');
});

server.listen(3000, () => {
  console.log('서버가 http://localhost:3000 에서 실행 중입니다');
});`

export default function NodejsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4">🟢</span>
            <h1 className="text-4xl md:text-5xl font-bold">Node.js</h1>
          </div>
          <p className="text-xl text-green-100 max-w-2xl">
            서버 사이드 JavaScript 런타임 환경. 빠르고 확장 가능한 네트워크 애플리케이션을 구축하세요.
          </p>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-12 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">빠른 시작</h2>
          <div className="bg-slate-800 rounded-lg p-6 overflow-x-auto">
            <pre className="text-green-400 text-sm md:text-base">
              <code>{codeExample}</code>
            </pre>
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
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 card-hover"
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
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Resources */}
      <section className="bg-slate-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            추가 리소스
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://nodejs.org/docs/latest/api/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">공식 API 문서</h3>
              <p className="text-gray-600 text-sm">Node.js 공식 API 레퍼런스</p>
            </a>
            <a
              href="https://www.npmjs.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">npm Registry</h3>
              <p className="text-gray-600 text-sm">수백만 개의 패키지 탐색</p>
            </a>
            <a
              href="https://github.com/nodejs/node"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2 text-slate-800">GitHub 저장소</h3>
              <p className="text-gray-600 text-sm">Node.js 소스 코드와 이슈</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
