import { useFormContext, useWatch } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { calcDerivedStats, rollCharacteristics } from '../../lib/character'
import { Button } from '../ui/Button'

const CHARACTERISTICS = [
  { key: 'str' as const, label: '筋力', abbr: 'STR', desc: '3D6' },
  { key: 'con' as const, label: '体力', abbr: 'CON', desc: '3D6' },
  { key: 'siz' as const, label: '体格', abbr: 'SIZ', desc: '2D6+6' },
  { key: 'int_val' as const, label: '知性', abbr: 'INT', desc: '2D6+6' },
  { key: 'pow' as const, label: '意志力', abbr: 'POW', desc: '3D6' },
  { key: 'dex' as const, label: '敏捷性', abbr: 'DEX', desc: '3D6' },
  { key: 'app' as const, label: '外見', abbr: 'APP', desc: '3D6' },
  { key: 'edu' as const, label: '教育', abbr: 'EDU', desc: '3D6+3' },
  { key: 'luk' as const, label: '幸運', abbr: 'LUK', desc: '3D6' },
]

export function CharacteristicsSection() {
  const { register, setValue, getValues } = useFormContext<CharacterFormData>()

  const values = useWatch<CharacterFormData>({
    name: ['str', 'con', 'siz', 'int_val', 'pow', 'dex', 'app', 'edu', 'luk'],
  })

  const derived = calcDerivedStats({
    str: Number(values[0]) || 10,
    con: Number(values[1]) || 10,
    siz: Number(values[2]) || 13,
    int_val: Number(values[3]) || 13,
    pow: Number(values[4]) || 10,
    dex: Number(values[5]) || 10,
    app: Number(values[6]) || 10,
    edu: Number(values[7]) || 14,
    luk: Number(values[8]) || 10,
  })

  const handleAutoRoll = () => {
    const rolled = rollCharacteristics()
    Object.entries(rolled).forEach(([key, value]) => {
      setValue(key as keyof CharacterFormData, value, { shouldDirty: true })
    })
    // Update derived stats in form
    const newDerived = calcDerivedStats(rolled)
    setValue('current_hp', newDerived.hp)
    setValue('current_mp', newDerived.mp)
    setValue('current_san', newDerived.san)
  }

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        <h2 className="text-lg font-serif text-cthulhu-gold">能力値</h2>
        <Button type="button" variant="ghost" size="sm" onClick={handleAutoRoll}>
          🎲 自動生成
        </Button>
      </div>

      {/* Characteristics grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {CHARACTERISTICS.map(({ key, label, abbr, desc }) => {
          const val = Number(getValues(key)) || 0
          return (
            <div key={key} className="flex flex-col items-center">
              <label className="text-xs text-gray-400 mb-1">{abbr}</label>
              <label className="text-xs text-cthulhu-parchment mb-1">{label}</label>
              <input
                {...register(key, { valueAsNumber: true, min: 1, max: 30 })}
                type="number"
                min={1}
                max={30}
                className="w-16 text-center bg-cthulhu-dark border border-cthulhu-brown rounded py-1 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold text-lg font-bold"
              />
              <span className="text-xs text-cthulhu-gold mt-1">{val * 5}%</span>
              <span className="text-xs text-gray-500">{desc}</span>
            </div>
          )
        })}
      </div>

      {/* Derived Stats */}
      <div className="border-t border-cthulhu-gold border-opacity-30 pt-4">
        <h3 className="text-sm font-serif text-cthulhu-gold mb-3">派生ステータス</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {/* HP */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400 mb-1">耐久力 (HP)</div>
            <div className="text-xs text-gray-500 mb-1">最大: {derived.hp}</div>
            <input
              {...register('current_hp', { valueAsNumber: true })}
              type="number"
              min={0}
              max={derived.hp}
              className="w-full text-center bg-cthulhu-brown border border-cthulhu-brown rounded py-1 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold font-bold"
            />
          </div>
          {/* MP */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400 mb-1">マジックP (MP)</div>
            <div className="text-xs text-gray-500 mb-1">最大: {derived.mp}</div>
            <input
              {...register('current_mp', { valueAsNumber: true })}
              type="number"
              min={0}
              max={derived.mp}
              className="w-full text-center bg-cthulhu-brown border border-cthulhu-brown rounded py-1 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold font-bold"
            />
          </div>
          {/* SAN */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400 mb-1">正気度 (SAN)</div>
            <div className="text-xs text-gray-500 mb-1">最大: {derived.san}</div>
            <input
              {...register('current_san', { valueAsNumber: true })}
              type="number"
              min={0}
              max={99}
              className="w-full text-center bg-cthulhu-brown border border-cthulhu-brown rounded py-1 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold font-bold"
            />
          </div>
          {/* Idea */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400">アイデア</div>
            <div className="text-xl font-bold text-cthulhu-gold text-center">{derived.idea}%</div>
          </div>
          {/* Luck */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400">幸運</div>
            <div className="text-xl font-bold text-cthulhu-gold text-center">{derived.luck}%</div>
          </div>
          {/* Know */}
          <div className="bg-cthulhu-dark rounded p-2">
            <div className="text-xs text-gray-400">知識</div>
            <div className="text-xl font-bold text-cthulhu-gold text-center">{derived.know}%</div>
          </div>
          {/* Damage Bonus */}
          <div className="bg-cthulhu-dark rounded p-2 col-span-2 md:col-span-3">
            <div className="text-xs text-gray-400">ダメージボーナス</div>
            <div className="text-xl font-bold text-cthulhu-gold text-center">{derived.damage_bonus}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
