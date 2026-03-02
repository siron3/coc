import { useFieldArray, useFormContext } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { Button } from '../ui/Button'

export function WeaponsSection() {
  const { register, control } = useFormContext<CharacterFormData>()
  const { fields, append, remove } = useFieldArray({ control, name: 'weapons' })

  const addWeapon = () => {
    append({ name: '', skill_name: '', damage: '', range: '-', attacks: 1, ammo: '-', malfunction: '-' })
  }

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        <h2 className="text-lg font-serif text-cthulhu-gold">武器・戦闘</h2>
        <Button type="button" variant="ghost" size="sm" onClick={addWeapon}>
          ＋ 武器追加
        </Button>
      </div>

      {fields.length === 0 && (
        <p className="text-gray-500 text-sm text-center py-4">武器がありません</p>
      )}

      {fields.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-cthulhu-gold border-opacity-20">
                <th className="text-left py-1 px-1">武器名</th>
                <th className="text-left py-1 px-1">技能</th>
                <th className="text-left py-1 px-1">ダメージ</th>
                <th className="text-left py-1 px-1">射程</th>
                <th className="text-center py-1 px-1">回数</th>
                <th className="text-left py-1 px-1">弾数</th>
                <th className="text-left py-1 px-1">故障</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {fields.map((field, i) => (
                <tr key={field.id} className="border-b border-cthulhu-gold border-opacity-10">
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.name`)}
                      placeholder="武器名"
                      className="w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.skill_name`)}
                      placeholder="技能名"
                      className="w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.damage`)}
                      placeholder="1D6+DB"
                      className="w-20 bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.range`)}
                      placeholder="近接"
                      className="w-16 bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.attacks`, { valueAsNumber: true })}
                      type="number"
                      min={1}
                      className="w-12 text-center bg-cthulhu-dark border border-cthulhu-brown rounded px-1 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.ammo`)}
                      placeholder="-"
                      className="w-12 bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <input
                      {...register(`weapons.${i}.malfunction`)}
                      placeholder="96+"
                      className="w-14 bg-cthulhu-dark border border-cthulhu-brown rounded px-2 py-0.5 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
                    />
                  </td>
                  <td className="py-1 px-1">
                    <button
                      type="button"
                      onClick={() => remove(i)}
                      className="text-red-500 hover:text-red-400 px-1"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
