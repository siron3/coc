import { useState, useRef } from 'react'
import { useFormContext } from 'react-hook-form'
import type { CharacterFormData } from '../../types/character'

interface PortraitUploadProps {
  onUpload: (file: File) => Promise<string | null>
}

export function PortraitUpload({ onUpload }: PortraitUploadProps) {
  const { watch, setValue } = useFormContext<CharacterFormData>()
  const imageUrl = watch('image_url')
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(imageUrl ?? null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Local preview
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)

    setUploading(true)
    const url = await onUpload(file)
    setUploading(false)

    if (url) {
      setValue('image_url', url)
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-32 h-40 bg-cthulhu-dark border-2 border-cthulhu-gold border-opacity-30 rounded-lg overflow-hidden cursor-pointer hover:border-opacity-60 transition-all flex items-center justify-center"
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img src={preview} alt="キャラクター画像" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-gray-500 p-2">
            <div className="text-3xl mb-1">🖼️</div>
            <div className="text-xs">画像をクリックして追加</div>
          </div>
        )}
      </div>
      {uploading && <p className="text-xs text-cthulhu-gold">アップロード中...</p>}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="text-xs text-cthulhu-gold hover:underline"
      >
        {preview ? '画像を変更' : '画像を選択'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  )
}
