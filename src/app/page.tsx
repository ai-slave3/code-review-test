import Link from 'next/link'

const features = [
  {
    title: 'Node.js',
    description: '서버 사이드 JavaScript의 모든 것. 비동기 프로그래밍부터 REST API 개발까지.',
    icon: '🟢',
    color: 'bg-green-500',
    href: '/nodejs',
    topics: ['이벤트 루프', 'Express.js', 'npm 패키지', '파일 시스템'],
  },
  {
    title: 'Electron',
    description: '웹 기술로 데스크톱 앱 만들기. 크로스 플랫폼 개발의 핵심.',
    icon: '⚡',
    color: 'bg-cyan-500',
    href: '/electron',
    topics: ['메인/렌더러 프로세스', 'IPC 통신', '네이티브 API', '앱 배포'],
  },
]

const tutorials = [
  {
    title: 'CLI 도구 만들기',
    description: 'Node.js로 나만의 커맨드라인 도구를 제작합니다.',
    level: '초급',
    duration: '2시간',
  },
  {
    title: '실시간 채팅 앱',
    description: 'Socket.io와 Electron으로 채팅 애플리케이션을 구축합니다.',
    level: '중급',
    duration: '4시간',
  },
  {
    title: '마크다운 에디터',
    description: 'Electron으로 실용적인 마크다운 에디터를 만듭니다.',
    level: '중급',
    duration: '3시간',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            🦍 킹콩과 함께하는
            <br />
            <span className="text-amber-300">Node.js & Electron</span> 마스터
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            백엔드부터 데스크톱 애플리케이션까지,
            <br />
            JavaScript 생태계의 강력한 힘을 경험하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/nodejs"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Node.js 시작하기
            </Link>
            <Link
              href="/electron"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Electron 배우기
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            학습 트랙
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-white rounded-2xl shadow-lg p-8 card-hover"
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{feature.icon}</span>
                  <h3 className="text-2xl font-bold text-slate-800">{feature.title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.topics.map((topic) => (
                    <span
                      key={topic}
                      className={`${feature.color} text-white px-3 py-1 rounded-full text-sm`}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="bg-slate-100 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">
            실전 튜토리얼
          </h2>
          <p className="text-center text-gray-600 mb-12">
            프로젝트 기반 학습으로 실력을 키우세요
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <div
                key={tutorial.title}
                className="bg-white rounded-xl shadow-md p-6 card-hover"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                    {tutorial.level}
                  </span>
                  <span className="text-gray-500 text-sm">{tutorial.duration}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-800">
                  {tutorial.title}
                </h3>
                <p className="text-gray-600">{tutorial.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/tutorials"
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
            >
              모든 튜토리얼 보기
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            왜 Node.js + Electron인가?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">하나의 언어</h3>
              <p className="text-gray-600">
                JavaScript 하나로 프론트엔드, 백엔드, 데스크톱 앱까지 모두 개발
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">크로스 플랫폼</h3>
              <p className="text-gray-600">
                Windows, macOS, Linux 모두 지원하는 애플리케이션 개발
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📦</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">풍부한 생태계</h3>
              <p className="text-gray-600">
                npm의 수백만 패키지로 빠르고 효율적인 개발 가능
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-gray-300 mb-8">
            킹콩과 함께라면 Node.js와 Electron 마스터가 어렵지 않습니다
          </p>
          <Link
            href="/nodejs"
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-block"
          >
            무료로 학습 시작하기
          </Link>
        </div>
      </section>
    </div>
  )
}
