import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { calcSkillTotal } from '../../lib/character'
import { Button } from '../ui/Button'
import { useState } from 'react'

export function SkillsSection() {
  const { register, control } = useFormContext<CharacterFormData>()
  const { fields, append, remove } = useFieldArray({ control, name: 'skills' })
  const [search, setSearch] = useState('')

  const skillValues = useWatch({ control, name: 'skills' })

  const filteredIndexes = fields
    .map((_, i) => i)
    .filter(i => {
      const skill = skillValues?.[i]
      if (!skill) return false
      return !search || skill.name.includes(search)
    })

  const addCustomSkill = () => {
    append({ name: '新規技能', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false })
  }

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        <h2 className="text-lg font-serif text-cthulhu-gold">技能</h2>
        <Button type="button" variant="ghost" size="sm" onClick={addCustomSkill}>
          ＋ 技能追加
        </Button>
      </div>

      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="技能名で絞り込み..."
          className="w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-3 py-1.5 text-sm text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
        />
      </div>

      {/* Header */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_auto] gap-1 text-xs text-gray-400 mb-2 px-1">
        <span>技能名</span>
        <span className="text-center">基本値</span>
        <span className="text-center">職業</span>
        <span className="text-center">趣味</span>
        <span className="text-center">成長</span>
        <span className="text-center">他</span>
        <span className="text-center">合計</span>
        <span className="text-center">✓</span>
      </div>

      {/* Skills list */}
      <div className="flex flex-col gap-1 max-h-[500px] overflow-y-auto pr-1">
        {filteredIndexes.map((i) => {
          const skill = skillValues?.[i]
          const total = skill ? calcSkillTotal({
            base: Number(skill.base) || 0,
            occupation: Number(skill.occupation) || 0,
            hobby: Number(skill.hobby) || 0,
            growth: Number(skill.growth) || 0,
            other: Number(skill.other) || 0,
            name: skill.name,
            checked: skill.checked,
          }) : 0

          return (
            <div key={fields[i].id} className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_auto] gap-1 items-center">
              <input
                {...register(`skills.${i}.name`)}
                className="bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-sm text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
              />
              <input
                {...register(`skills.${i}.base`, { valueAsNumber: true })}
                type="number"
                min={0}
                max={99}
                className="w-full text-center bg-cthulhu-dark border border-cthulhu-brown rounded py-0.5 text-sm text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
              />
              <input
                {...register(`skills.${i}.occupation`, { valueAsNumber: true })}
                type="number"
                min={0}
                className="w-full text-center bg-cthulhu-dark border border-yellow-900 rounded py-0.5 text-sm text-yellow-300 focus:outline-none focus:border-yellow-500"
              />
              <input
                {...register(`skills.${i}.hobby`, { valueAsNumber: true })}
                type="number"
                min={0}
                className="w-full text-center bg-cthulhu-dark border border-blue-900 rounded py-0.5 text-sm text-blue-300 focus:outline-none focus:border-blue-500"
              />
              <input
                {...register(`skills.${i}.growth`, { valueAsNumber: true })}
                type="number"
                min={0}
                className="w-full text-center bg-cthulhu-dark border border-green-900 rounded py-0.5 text-sm text-green-300 focus:outline-none focus:border-green-500"
              />
              <input
                {...register(`skills.${i}.other`, { valueAsNumber: true })}
                type="number"
                min={0}
                className="w-full text-center bg-cthulhu-dark border border-cthulhu-brown rounded py-0.5 text-sm text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
              />
              <div className={`text-center font-bold text-sm rounded py-0.5 ${
                total >= 90 ? 'text-purple-400' :
                total >= 70 ? 'text-green-400' :
                total >= 50 ? 'text-yellow-400' :
                'text-cthulhu-parchment'
              }`}>
                {total}
              </div>
              <div className="flex items-center gap-1">
                <input
                  {...register(`skills.${i}.checked`)}
                  type="checkbox"
                  className="accent-cthulhu-gold"
                />
                <button
                  type="button"
                  onClick={() => remove(i)}
                  className="text-red-500 hover:text-red-400 text-xs leading-none"
                  title="削除"
                >
                  ×
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 pt-3 border-t border-cthulhu-gold border-opacity-20 flex gap-4 text-xs">
        <span className="text-yellow-300">■ 職業技能点</span>
        <span className="text-blue-300">■ 趣味技能点</span>
        <span className="text-green-300">■ 成長</span>
        <span className="text-purple-400">■ 90%+</span>
        <span className="text-green-400">■ 70%+</span>
        <span className="text-yellow-400">■ 50%+</span>
      </div>
    </section>
  )
}
