import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCharacters } from '../hooks/useCharacters'
import type { Character } from '../types/character'
import { calcDerivedStats, calcSkillTotal } from '../lib/character'
import { Button } from '../components/ui/Button'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

export function CharacterViewPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const { fetchCharacter, loading } = useCharacters()
  const [character, setCharacter] = useState<Character | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!id) return
    fetchCharacter(id).then(setCharacter)
  }, [id, fetchCharacter])

  if (loading) {
    return (
      <div className="min-h-screen bg-cthulhu-dark flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!character) {
    return (
      <div className="min-h-screen bg-cthulhu-dark flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400 font-serif text-xl">キャラクターが見つかりません</p>
        <Link to="/characters" className="text-cthulhu-gold hover:underline">
          一覧へ戻る
        </Link>
      </div>
    )
  }

  const derived = calcDerivedStats(character)
  const isOwner = user?.id === character.user_id
  const skills = character.skills ?? []

  const CHARACTERISTICS = [
    { key: 'str', label: '筋力', abbr: 'STR', value: character.str },
    { key: 'con', label: '体力', abbr: 'CON', value: character.con },
    { key: 'siz', label: '体格', abbr: 'SIZ', value: character.siz },
    { key: 'int_val', label: '知性', abbr: 'INT', value: character.int_val },
    { key: 'pow', label: '意志力', abbr: 'POW', value: character.pow },
    { key: 'dex', label: '敏捷性', abbr: 'DEX', value: character.dex },
    { key: 'app', label: '外見', abbr: 'APP', value: character.app },
    { key: 'edu', label: '教育', abbr: 'EDU', value: character.edu },
    { key: 'luk', label: '幸運', abbr: 'LUK', value: character.luk },
  ]

  return (
    <div className="min-h-screen bg-cthulhu-dark print:bg-white">
      {/* Header */}
      <header className="bg-cthulhu-brown border-b border-cthulhu-gold border-opacity-30 px-4 py-3 print:hidden">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/characters" className="text-cthulhu-gold hover:underline text-sm">
              ← 一覧へ
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => window.print()}>
              🖨️ 印刷
            </Button>
            {isOwner && (
              <Button size="sm" onClick={() => navigate(`/characters/${id}/edit`)}>
                編集
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 print:px-0 print:py-0">
        {/* Character Header */}
        <div className="flex gap-6 mb-6 bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4 print:border-0 print:bg-white">
          {/* Portrait */}
          <div className="w-28 h-36 bg-cthulhu-dark rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
            {character.image_url ? (
              <img src={character.image_url} alt={character.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl opacity-30">🧙</span>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-serif text-cthulhu-gold mb-1">{character.name}</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1 text-sm">
              <InfoItem label="プレイヤー" value={character.player_name} />
              <InfoItem label="職業" value={character.occupation} />
              <InfoItem label="年齢" value={character.age ? `${character.age}歳` : ''} />
              <InfoItem label="性別" value={character.sex} />
              <InfoItem label="出身地" value={character.hometown} />
              <InfoItem label="学校" value={character.school} />
            </div>
            {character.is_public && (
              <span className="inline-block mt-2 text-xs bg-green-900 text-green-300 px-2 py-0.5 rounded">公開</span>
            )}
          </div>
        </div>

        {/* Characteristics + Derived */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Characteristics */}
          <div className="md:col-span-2 bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
            <h2 className="text-base font-serif text-cthulhu-gold mb-3 border-b border-cthulhu-gold border-opacity-30 pb-1">
              能力値
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {CHARACTERISTICS.map(({ abbr, label, value }) => (
                <div key={abbr} className="bg-cthulhu-dark rounded p-2 text-center">
                  <div className="text-xs text-gray-400">{abbr}</div>
                  <div className="text-xs text-gray-500">{label}</div>
                  <div className="text-xl font-bold text-cthulhu-gold">{value}</div>
                  <div className="text-xs text-cthulhu-parchment">{(value ?? 0) * 5}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Derived Stats */}
          <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
            <h2 className="text-base font-serif text-cthulhu-gold mb-3 border-b border-cthulhu-gold border-opacity-30 pb-1">
              派生ステータス
            </h2>
            <div className="flex flex-col gap-2">
              <StatBar label="HP" current={character.current_hp} max={derived.hp} color="red" />
              <StatBar label="MP" current={character.current_mp} max={derived.mp} color="blue" />
              <StatBar label="SAN" current={character.current_san} max={derived.san} color="yellow" />
              <div className="mt-2 grid grid-cols-2 gap-1 text-sm">
                <DerivedItem label="アイデア" value={`${derived.idea}%`} />
                <DerivedItem label="幸運" value={`${derived.luck}%`} />
                <DerivedItem label="知識" value={`${derived.know}%`} />
                <DerivedItem label="DB" value={derived.damage_bonus} />
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4 mb-4">
          <h2 className="text-base font-serif text-cthulhu-gold mb-3 border-b border-cthulhu-gold border-opacity-30 pb-1">
            技能
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
            {skills.map((skill, i) => {
              const total = calcSkillTotal(skill)
              return (
                <div key={i} className={`flex items-center justify-between text-xs px-2 py-1 rounded ${
                  skill.checked ? 'bg-cthulhu-gold bg-opacity-10 border border-cthulhu-gold border-opacity-30' : 'bg-cthulhu-dark'
                }`}>
                  <span className="text-cthulhu-parchment truncate">
                    {skill.checked && <span className="text-cthulhu-gold mr-1">✓</span>}
                    {skill.name}
                  </span>
                  <span className={`font-bold ml-2 flex-shrink-0 ${
                    total >= 90 ? 'text-purple-400' :
                    total >= 70 ? 'text-green-400' :
                    total >= 50 ? 'text-yellow-400' :
                    'text-cthulhu-parchment'
                  }`}>
                    {total}%
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Weapons */}
        {character.weapons && character.weapons.length > 0 && (
          <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4 mb-4">
            <h2 className="text-base font-serif text-cthulhu-gold mb-3 border-b border-cthulhu-gold border-opacity-30 pb-1">
              武器
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-gray-400 border-b border-cthulhu-gold border-opacity-20">
                    <th className="text-left py-1">武器名</th>
                    <th className="text-left py-1">技能</th>
                    <th className="text-left py-1">ダメージ</th>
                    <th className="text-left py-1">射程</th>
                    <th className="text-center py-1">回数</th>
                    <th className="text-left py-1">弾数</th>
                    <th className="text-left py-1">故障</th>
                  </tr>
                </thead>
                <tbody>
                  {character.weapons.map((w, i) => (
                    <tr key={i} className="text-cthulhu-parchment border-b border-cthulhu-gold border-opacity-10">
                      <td className="py-1">{w.name}</td>
                      <td className="py-1 text-cthulhu-gold">{w.skill_name}</td>
                      <td className="py-1">{w.damage}</td>
                      <td className="py-1">{w.range}</td>
                      <td className="py-1 text-center">{w.attacks}</td>
                      <td className="py-1">{w.ammo}</td>
                      <td className="py-1">{w.malfunction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Backstory */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {[
            { label: '描写', value: character.backstory_description },
            { label: '思想・信念', value: character.backstory_ideology },
            { label: '重要な人々', value: character.backstory_significant_people },
            { label: '意味のある場所', value: character.backstory_meaningful_locations },
            { label: '宝物', value: character.backstory_treasured_possessions },
            { label: '特徴', value: character.backstory_traits },
            { label: '傷・傷跡・病気', value: character.backstory_injuries },
            { label: '恐怖症・マニア', value: character.backstory_phobias },
            { label: '秘伝・魔導書', value: character.backstory_arcane_tomes },
            { label: '遭遇した存在', value: character.backstory_encounters },
          ].filter(f => f.value).map(({ label, value }) => (
            <div key={label} className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-3">
              <h3 className="text-xs font-serif text-cthulhu-gold mb-1">{label}</h3>
              <p className="text-sm text-cthulhu-parchment whitespace-pre-wrap">{value}</p>
            </div>
          ))}
        </div>

        {/* Possessions & Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {character.possessions && (
            <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-3">
              <h3 className="text-xs font-serif text-cthulhu-gold mb-1">所持品・装備</h3>
              <p className="text-sm text-cthulhu-parchment whitespace-pre-wrap">{character.possessions}</p>
            </div>
          )}
          {character.notes && (
            <div className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-3">
              <h3 className="text-xs font-serif text-cthulhu-gold mb-1">メモ</h3>
              <p className="text-sm text-cthulhu-parchment whitespace-pre-wrap">{character.notes}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function InfoItem({ label, value }: { label: string; value?: string | number | null }) {
  if (!value) return null
  return (
    <div>
      <span className="text-gray-500 text-xs">{label}: </span>
      <span className="text-cthulhu-parchment">{value}</span>
    </div>
  )
}

function DerivedItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cthulhu-dark rounded p-1 text-center">
      <div className="text-xs text-gray-400">{label}</div>
      <div className="font-bold text-cthulhu-gold">{value}</div>
    </div>
  )
}

function StatBar({ label, current, max, color }: { label: string; current: number; max: number; color: 'red' | 'blue' | 'yellow' }) {
  const pct = max > 0 ? Math.min(100, Math.round((current / max) * 100)) : 0
  const colorClass = { red: 'bg-red-700', blue: 'bg-blue-700', yellow: 'bg-yellow-600' }[color]
  return (
    <div>
      <div className="flex justify-between text-xs mb-0.5">
        <span className="text-gray-400">{label}</span>
        <span className="text-cthulhu-parchment font-bold">{current}/{max}</span>
      </div>
      <div className="h-3 bg-cthulhu-dark rounded overflow-hidden">
        <div className={`h-full ${colorClass} transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
