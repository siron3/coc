import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCharacters } from '../hooks/useCharacters'
import type { CharacterSummary } from '../types/character'
import { Button } from '../components/ui/Button'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

export function CharacterListPage() {
  const { user, signOut } = useAuth()
  const { fetchCharacters, deleteCharacter, loading } = useCharacters()
  const [characters, setCharacters] = useState<CharacterSummary[]>([])
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchCharacters().then(setCharacters)
  }, [fetchCharacters])

  const handleDelete = async (id: string) => {
    const ok = await deleteCharacter(id)
    if (ok) {
      setCharacters(prev => prev.filter(c => c.id !== id))
      setDeleteConfirm(null)
    }
  }

  return (
    <div className="min-h-screen bg-cthulhu-dark">
      {/* Header */}
      <header className="bg-cthulhu-brown border-b border-cthulhu-gold border-opacity-30 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐙</span>
            <div>
              <h1 className="text-lg font-serif text-cthulhu-gold leading-tight">
                クトゥルフ神話TRPG
              </h1>
              <p className="text-xs text-gray-400">キャラクターシート管理</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400 hidden sm:block">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={signOut}>
              ログアウト
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-serif text-cthulhu-parchment">
            キャラクター一覧
          </h2>
          <Button onClick={() => navigate('/characters/new')}>
            ＋ 新規作成
          </Button>
        </div>

        {loading ? (
          <div className="py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : characters.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📜</div>
            <p className="text-gray-400 font-serif text-lg mb-6">
              キャラクターがいません
            </p>
            <Button onClick={() => navigate('/characters/new')}>
              最初のキャラクターを作成
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {characters.map(character => (
              <div
                key={character.id}
                className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-20 rounded-lg overflow-hidden hover:border-opacity-50 transition-all group"
              >
                {/* Portrait */}
                <div className="h-40 bg-cthulhu-dark flex items-center justify-center overflow-hidden">
                  {character.image_url ? (
                    <img
                      src={character.image_url}
                      alt={character.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="text-5xl opacity-30">🧙</div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h3 className="font-serif text-cthulhu-gold text-base truncate">
                    {character.name || '名前なし'}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {character.occupation || '職業不明'} · {character.age ?? '?'}歳
                  </p>
                  {character.player_name && (
                    <p className="text-xs text-gray-500 mt-0.5">
                      PL: {character.player_name}
                    </p>
                  )}
                  <p className="text-xs text-gray-600 mt-1">
                    更新: {new Date(character.updated_at).toLocaleDateString('ja-JP')}
                    {character.is_public && <span className="ml-2 text-green-600">公開</span>}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2 mt-3">
                    <Link
                      to={`/characters/${character.id}`}
                      className="flex-1 text-center text-xs bg-cthulhu-dark hover:bg-cthulhu-gold hover:text-cthulhu-dark text-cthulhu-gold border border-cthulhu-gold border-opacity-40 rounded py-1.5 transition-colors"
                    >
                      閲覧
                    </Link>
                    <Link
                      to={`/characters/${character.id}/edit`}
                      className="flex-1 text-center text-xs bg-cthulhu-dark hover:bg-cthulhu-gold hover:text-cthulhu-dark text-cthulhu-gold border border-cthulhu-gold border-opacity-40 rounded py-1.5 transition-colors"
                    >
                      編集
                    </Link>
                    <button
                      onClick={() => setDeleteConfirm(character.id)}
                      className="text-xs text-red-500 hover:text-red-400 border border-red-900 hover:border-red-500 rounded px-2 py-1.5 transition-colors"
                    >
                      削除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-50 rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-serif text-cthulhu-gold text-lg mb-3">キャラクターを削除</h3>
            <p className="text-cthulhu-parchment text-sm mb-6">
              このキャラクターを削除しますか？この操作は取り消せません。
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>
                キャンセル
              </Button>
              <Button variant="danger" onClick={() => handleDelete(deleteConfirm)} loading={loading}>
                削除する
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
