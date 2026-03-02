import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useForm, FormProvider } from 'react-hook-form'
import type { CharacterFormData } from '../types/character'
import { getDefaultCharacter } from '../lib/character'
import { useCharacters } from '../hooks/useCharacters'
import { BasicInfoSection } from '../components/character/BasicInfoSection'
import { CharacteristicsSection } from '../components/character/CharacteristicsSection'
import { SkillsSection } from '../components/character/SkillsSection'
import { WeaponsSection } from '../components/character/WeaponsSection'
import { BackstorySection } from '../components/character/BackstorySection'
import { PossessionsSection } from '../components/character/PossessionsSection'
import { PortraitUpload } from '../components/character/PortraitUpload'
import { Button } from '../components/ui/Button'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

type TabKey = 'basic' | 'characteristics' | 'skills' | 'weapons' | 'backstory' | 'possessions'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'basic', label: '基本情報' },
  { key: 'characteristics', label: '能力値' },
  { key: 'skills', label: '技能' },
  { key: 'weapons', label: '武器' },
  { key: 'backstory', label: '背景' },
  { key: 'possessions', label: '所持品' },
]

export function CharacterFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEdit = !!id
  const navigate = useNavigate()
  const { fetchCharacter, createCharacter, updateCharacter, uploadImage, loading } = useCharacters()
  const [activeTab, setActiveTab] = useState<TabKey>('basic')
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [characterId] = useState<string | null>(id ?? null)

  const methods = useForm<CharacterFormData>({
    defaultValues: getDefaultCharacter() as CharacterFormData,
  })

  const { handleSubmit, reset, formState: { isSubmitting } } = methods

  // Load existing character for edit
  useEffect(() => {
    if (!isEdit || !id) return
    fetchCharacter(id).then(character => {
      if (character) {
        const { id: _id, user_id: _uid, created_at: _ca, updated_at: _ua, ...formData } = character
        reset(formData as CharacterFormData)
      }
    })
  }, [isEdit, id, fetchCharacter, reset])

  const handlePortraitUpload = async (file: File): Promise<string | null> => {
    const targetId = characterId ?? 'temp-' + Date.now()
    return uploadImage(targetId, file)
  }

  const onSubmit = async (data: CharacterFormData) => {
    setSubmitError(null)
    try {
      if (isEdit && id) {
        await updateCharacter(id, data)
        navigate(`/characters/${id}`)
      } else {
        const created = await createCharacter(data)
        if (created) {
          navigate(`/characters/${created.id}`)
        }
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : '保存に失敗しました')
    }
  }

  if (isEdit && loading && !methods.formState.defaultValues?.name) {
    return (
      <div className="min-h-screen bg-cthulhu-dark flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cthulhu-dark">
      {/* Header */}
      <header className="bg-cthulhu-brown border-b border-cthulhu-gold border-opacity-30 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/characters" className="text-cthulhu-gold hover:underline text-sm">
              ← 一覧へ
            </Link>
            <span className="text-gray-600">|</span>
            <h1 className="font-serif text-cthulhu-gold">
              {isEdit ? 'キャラクター編集' : 'キャラクター作成'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {isEdit && (
              <Button variant="ghost" size="sm" onClick={() => navigate(`/characters/${id}`)}>
                閲覧
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              loading={isSubmitting}
              onClick={handleSubmit(onSubmit)}
            >
              保存
            </Button>
          </div>
        </div>
      </header>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto px-4 py-4">
          {submitError && (
            <div className="bg-red-900 border border-red-700 text-red-200 rounded p-3 mb-4 text-sm">
              {submitError}
            </div>
          )}

          {/* Portrait + Tabs layout */}
          <div className="flex gap-4">
            {/* Portrait sidebar */}
            <div className="hidden md:flex flex-col items-center pt-2">
              <PortraitUpload onUpload={handlePortraitUpload} />
            </div>

            {/* Tab content */}
            <div className="flex-1 min-w-0">
              {/* Tabs */}
              <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
                {TABS.map(tab => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`
                      px-3 py-1.5 text-sm font-serif rounded whitespace-nowrap transition-colors
                      ${activeTab === tab.key
                        ? 'bg-cthulhu-gold text-cthulhu-dark'
                        : 'bg-cthulhu-brown text-cthulhu-parchment hover:bg-opacity-80 border border-cthulhu-gold border-opacity-20'
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Mobile portrait */}
              {activeTab === 'basic' && (
                <div className="flex md:hidden justify-center mb-4">
                  <PortraitUpload onUpload={handlePortraitUpload} />
                </div>
              )}

              {/* Tab Panels */}
              {activeTab === 'basic' && <BasicInfoSection />}
              {activeTab === 'characteristics' && <CharacteristicsSection />}
              {activeTab === 'skills' && <SkillsSection />}
              {activeTab === 'weapons' && <WeaponsSection />}
              {activeTab === 'backstory' && <BackstorySection />}
              {activeTab === 'possessions' && <PossessionsSection />}
            </div>
          </div>

          {/* Bottom save button */}
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-cthulhu-gold border-opacity-20">
            <Button variant="ghost" type="button" onClick={() => navigate(isEdit ? `/characters/${id}` : '/characters')}>
              キャンセル
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {isEdit ? '変更を保存' : 'キャラクターを作成'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
