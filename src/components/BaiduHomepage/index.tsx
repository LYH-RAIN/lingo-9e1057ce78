import { useState } from 'react'

const BaiduHomepage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.open(`https://www.baidu.com/s?wd=${encodeURIComponent(searchQuery)}`, '_blank')
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex justify-end p-4">
        <nav>
          <ul className="flex space-x-6 text-sm">
            <li><a href="https://news.baidu.com" className="text-gray-700 hover:text-blue-600">新闻</a></li>
            <li><a href="https://haoma.baidu.com" className="text-gray-700 hover:text-blue-600">hao123</a></li>
            <li><a href="https://map.baidu.com" className="text-gray-700 hover:text-blue-600">地图</a></li>
            <li><a href="https://tieba.baidu.com" className="text-gray-700 hover:text-blue-600">贴吧</a></li>
            <li><a href="https://xueshu.baidu.com" className="text-gray-700 hover:text-blue-600">学术</a></li>
            <li><a href="https://passport.baidu.com" className="text-gray-700 hover:text-blue-600">登录</a></li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-normal text-gray-800 tracking-tight">
            <span className="text-blue-600">百</span>
            <span className="text-red-600">度</span>
          </h1>
        </div>

        <form onSubmit={handleSearch} className="w-full max-w-xl">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="百度一下"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-full text-sm transition-colors"
            >
              百度一下
            </button>
          </div>
        </form>

        <div className="mt-8 flex space-x-4">
          <button className="text-blue-600 hover:text-blue-800 text-sm">
            百度首页
          </button>
          <button className="text-blue-600 hover:text-blue-800 text-sm">
            把百度设为主页
          </button>
          <button className="text-blue-600 hover:text-blue-800 text-sm">
            关于百度
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-gray-500 border-t border-gray-200">
        <div className="space-y-1">
          <p>
            ©2023 Baidu 
            <a href="https://www.baidu.com" className="hover:text-blue-600 mx-1">使用百度前必读</a> 
            <a href="https://ir.baidu.com" className="hover:text-blue-600 mx-1">京公网安备11000002000001号</a>
          </p>
          <p>
            <a href="https://jianyi.baidu.com" className="hover:text-blue-600 mx-1">意见反馈</a>
            <a href="https://help.baidu.com" className="hover:text-blue-600 mx-1">帮助中心</a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default BaiduHomepage