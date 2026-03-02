import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

export function AuthForm() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setMessage('確認メールを送信しました。メールを確認してください。')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(translateError(message))
    } finally {
      setLoading(false)
    }
  }

  function translateError(msg: string): string {
    if (msg.includes('Invalid login credentials')) return 'メールアドレスまたはパスワードが正しくありません'
    if (msg.includes('Email not confirmed')) return 'メールアドレスの確認が完了していません'
    if (msg.includes('User already registered')) return 'このメールアドレスは既に登録されています'
    if (msg.includes('Password should be at least')) return 'パスワードは6文字以上で入力してください'
    return msg
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-900 border border-red-700 text-red-200 rounded p-3 text-sm">
          {error}
        </div>
      )}
      {message && (
        <div className="bg-green-900 border border-green-700 text-green-200 rounded p-3 text-sm">
          {message}
        </div>
      )}

      <Input
        label="メールアドレス"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="email"
        placeholder="your@email.com"
      />
      <Input
        label="パスワード"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        placeholder="6文字以上"
        minLength={6}
      />

      <Button type="submit" loading={loading} className="w-full mt-2">
        {mode === 'login' ? 'ログイン' : 'アカウント作成'}
      </Button>

      <div className="text-center">
        <button
          type="button"
          onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(null); setMessage(null) }}
          className="text-cthulhu-gold hover:underline text-sm"
        >
          {mode === 'login' ? 'アカウントをお持ちでない方はこちら' : 'すでにアカウントをお持ちの方はこちら'}
        </button>
      </div>
    </form>
  )
}
