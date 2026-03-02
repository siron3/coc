import { useFormContext } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { Input } from '../ui/Input'

export function BasicInfoSection() {
  const { register, formState: { errors } } = useFormContext<CharacterFormData>()

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <h2 className="text-lg font-serif text-cthulhu-gold mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        基本情報
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="キャラクター名 *"
          {...register('name', { required: 'キャラクター名は必須です' })}
          error={errors.name?.message}
          placeholder="探索者の名前"
        />
        <Input
          label="プレイヤー名"
          {...register('player_name')}
          placeholder="あなたの名前"
        />
        <Input
          label="年齢"
          type="number"
          min={15}
          max={99}
          {...register('age', { valueAsNumber: true, min: 15, max: 99 })}
          placeholder="20"
        />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-serif text-cthulhu-gold">性別</label>
          <select
            {...register('sex')}
            className="w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-3 py-2 text-cthulhu-parchment focus:outline-none focus:border-cthulhu-gold"
          >
            <option value="">選択してください</option>
            <option value="男性">男性</option>
            <option value="女性">女性</option>
            <option value="その他">その他</option>
          </select>
        </div>
        <Input
          label="職業"
          {...register('occupation')}
          placeholder="探偵、教授、医師など"
        />
        <Input
          label="出身地"
          {...register('hometown')}
          placeholder="アーカム、東京など"
        />
        <Input
          label="学校・学位"
          {...register('school')}
          placeholder="ミスカトニック大学など"
        />
      </div>
    </section>
  )
}
