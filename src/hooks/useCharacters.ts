import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Character, CharacterFormData, CharacterSummary } from '../types/character'

export function useCharacters() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCharacters = useCallback(async (): Promise<CharacterSummary[]> => {
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('characters')
        .select('id, name, player_name, occupation, age, image_url, created_at, updated_at, is_public')
        .order('updated_at', { ascending: false })

      if (error) throw error
      return data ?? []
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(message)
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchCharacter = useCallback(async (id: string): Promise<Character | null> => {
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('characters')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const createCharacter = useCallback(async (formData: CharacterFormData): Promise<Character | null> => {
    setLoading(true)
    setError(null)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('認証が必要です')

      const { data, error } = await supabase
        .from('characters')
        .insert({ ...formData, user_id: user.id })
        .select()
        .single()

      if (error) throw error
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const updateCharacter = useCallback(async (id: string, formData: Partial<CharacterFormData>): Promise<Character | null> => {
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('characters')
        .update(formData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteCharacter = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true)
    setError(null)
    try {
      const { error } = await supabase
        .from('characters')
        .delete()
        .eq('id', id)

      if (error) throw error
      return true
    } catch (err) {
      const message = err instanceof Error ? err.message : 'エラーが発生しました'
      setError(message)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const uploadImage = useCallback(async (characterId: string, file: File): Promise<string | null> => {
    setLoading(true)
    setError(null)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('認証が必要です')

      const fileExt = file.name.split('.').pop()
      const filePath = `${user.id}/${characterId}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('character-images')
        .upload(filePath, file, { upsert: true })

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from('character-images')
        .getPublicUrl(filePath)

      return data.publicUrl
    } catch (err) {
      const message = err instanceof Error ? err.message : '画像のアップロードに失敗しました'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    fetchCharacters,
    fetchCharacter,
    createCharacter,
    updateCharacter,
    deleteCharacter,
    uploadImage,
  }
}
