import { AuthForm } from '../components/auth/AuthForm'

export function LoginPage() {
  return (
    <div className="min-h-screen bg-cthulhu-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🐙</div>
          <h1 className="text-3xl font-serif text-cthulhu-gold mb-2">
            クトゥルフ神話TRPG
          </h1>
          <p className="text-cthulhu-parchment opacity-70 font-serif">
            キャラクターシート管理システム
          </p>
          <p className="text-gray-500 text-xs mt-1">6th Edition</p>
        </div>

        {/* Form Card */}
        <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-40 rounded-lg p-6 shadow-xl">
          <AuthForm />
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-6">
          Call of Cthulhu Character Sheet Manager
        </p>
      </div>
    </div>
  )
}
