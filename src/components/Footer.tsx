import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🦍</span>
              <span className="text-xl font-bold">킹콩</span>
            </div>
            <p className="text-gray-400">
              Node.js와 Electron 개발자를 위한 종합 학습 플랫폼
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">학습 경로</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/nodejs" className="hover:text-green-400 transition-colors">
                  Node.js 기초
                </Link>
              </li>
              <li>
                <Link href="/electron" className="hover:text-cyan-400 transition-colors">
                  Electron 시작하기
                </Link>
              </li>
              <li>
                <Link href="/tutorials" className="hover:text-amber-400 transition-colors">
                  실전 튜토리얼
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">리소스</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="https://nodejs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Node.js 공식 문서
                </a>
              </li>
              <li>
                <a
                  href="https://www.electronjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Electron 공식 문서
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 킹콩. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
