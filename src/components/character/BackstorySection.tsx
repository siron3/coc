import { useFormContext } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'
import { TextArea } from '../ui/TextArea'

const BACKSTORY_FIELDS = [
  { key: 'backstory_description' as const, label: '描写', placeholder: 'キャラクターの外見や特徴を記述してください' },
  { key: 'backstory_ideology' as const, label: '思想・信念', placeholder: 'キャラクターが信じていることや人生観を記述してください' },
  { key: 'backstory_significant_people' as const, label: '重要な人々', placeholder: '家族、友人など重要な人物を記述してください' },
  { key: 'backstory_meaningful_locations' as const, label: '意味のある場所', placeholder: '思い出の場所や重要な場所を記述してください' },
  { key: 'backstory_treasured_possessions' as const, label: '宝物', placeholder: '大切にしている物を記述してください' },
  { key: 'backstory_traits' as const, label: '特徴', placeholder: 'キャラクターの個性や癖を記述してください' },
  { key: 'backstory_injuries' as const, label: '傷・傷跡・病気', placeholder: '過去の怪我や病気を記述してください' },
  { key: 'backstory_phobias' as const, label: '恐怖症・マニア', placeholder: '恐怖症や強迫観念を記述してください' },
  { key: 'backstory_arcane_tomes' as const, label: '秘伝・魔導書', placeholder: '読んだ魔導書や習得した呪文を記述してください' },
  { key: 'backstory_encounters' as const, label: '遭遇した存在', placeholder: '遭遇した怪異や存在を記述してください' },
]

export function BackstorySection() {
  const { register } = useFormContext<CharacterFormData>()

  return (
    <section className="bg-cthulhu-brown border border-cthulhu-gold border-opacity-30 rounded-lg p-4">
      <h2 className="text-lg font-serif text-cthulhu-gold mb-4 border-b border-cthulhu-gold border-opacity-30 pb-2">
        個人情報・背景
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BACKSTORY_FIELDS.map(({ key, label, placeholder }) => (
          <TextArea
            key={key}
            label={label}
            {...register(key)}
            placeholder={placeholder}
            rows={3}
          />
        ))}
      </div>
    </section>
  )
}
