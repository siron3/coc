import { useFormContext } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { TextArea } from '../ui/TextArea'

export function PossessionsSection() {
  const { register } = useFormContext<CharacterFormData>()

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <h2 className="text-lg font-serif text-cthulhu-gold mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        所持品・メモ
      </h2>
      <div className="flex flex-col gap-4">
        <TextArea
          label="所持品・装備"
          {...register('possessions')}
          placeholder="所持している道具や装備を記述してください"
          rows={5}
        />
        <TextArea
          label="メモ"
          {...register('notes')}
          placeholder="その他のメモを記述してください"
          rows={4}
        />
        <div className="flex items-center gap-3">
          <input
            {...register('is_public')}
            type="checkbox"
            id="is_public"
            className="accent-cthulhu-gold w-4 h-4"
          />
          <label htmlFor="is_public" className="text-sm text-cthulhu-parchment cursor-pointer">
            このキャラクターシートを公開する（URLを知っている人が閲覧できます）
          </label>
        </div>
      </div>
    </section>
  )
}
