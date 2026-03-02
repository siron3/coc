import type { DerivedStats, Skill, CharacterFormData } from '../types/character'

// ダメージボーナス計算
export function calcDamageBonus(str: number, siz: number): string {
  const total = str + siz
  if (total <= 12) return '-1D6'
  if (total <= 16) return '-1D4'
  if (total <= 24) return '+0'
  if (total <= 32) return '+1D4'
  if (total <= 40) return '+1D6'
  if (total <= 56) return '+2D6'
  if (total <= 72) return '+3D6'
  if (total <= 88) return '+4D6'
  return '+5D6'
}

// 派生ステータス計算
export function calcDerivedStats(data: Partial<CharacterFormData>): DerivedStats {
  const str = data.str ?? 10
  const con = data.con ?? 10
  const siz = data.siz ?? 13
  const int_val = data.int_val ?? 13
  const pow = data.pow ?? 10
  const edu = data.edu ?? 14
  const luk = data.luk ?? 10

  return {
    hp: Math.floor((con + siz) / 2),
    mp: pow,
    san: pow * 5,
    idea: int_val * 5,
    luck: luk * 5,
    know: edu * 5,
    damage_bonus: calcDamageBonus(str, siz),
  }
}

// デフォルト技能リスト (6版)
export function getDefaultSkills(eduValue: number = 14, dexValue: number = 10): Skill[] {
  const edu5 = eduValue * 5
  const dex2 = dexValue * 2

  return [
    // 探索技能
    { name: '目星', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '聞き耳', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '図書館', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '追跡', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '心理学', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'ナビゲート', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 対人技能
    { name: '信用', base: 15, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '説得', base: 15, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '言いくるめ', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '値切り', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '魅惑', base: 15, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 運動技能
    { name: '回避', base: dex2, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '登攀', base: 40, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '跳躍', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '水泳', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '乗馬', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 隠密技能
    { name: '隠す', base: 15, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '隠れる', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '忍び歩き', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '手さばき', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 技術技能
    { name: '応急手当', base: 30, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '機械修理', base: 20, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '電気修理', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '運転：自動車', base: 20, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '写真術', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '変装', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '鍵開け', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 知識技能
    { name: '歴史', base: 20, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '博物学', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '人類学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '考古学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '法律', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '医学', base: 5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '精神分析', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '薬学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '会計', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'コンピューター', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '物理学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '化学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '地質学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '天文学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '生物学', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 射撃技能
    { name: '拳銃', base: 20, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'ライフル', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'ショットガン', base: 30, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'サブマシンガン', base: 15, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 格闘技能
    { name: 'こぶし', base: 50, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: 'キック', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '頭突き', base: 10, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '組み付き', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '投擲', base: 25, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // 言語技能
    { name: '言語：母国語', base: edu5, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    { name: '言語：英語', base: 1, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
    // クトゥルフ神話
    { name: 'クトゥルフ神話', base: 0, occupation: 0, hobby: 0, growth: 0, other: 0, checked: false },
  ]
}

// 技能合計計算
export function calcSkillTotal(skill: Skill): number {
  return Math.min(99, skill.base + skill.occupation + skill.hobby + skill.growth + skill.other)
}

// ダイスロール
export function rollDice(count: number, sides: number): number {
  let total = 0
  for (let i = 0; i < count; i++) {
    total += Math.floor(Math.random() * sides) + 1
  }
  return total
}

// キャラクター能力値の自動生成
export function rollCharacteristics() {
  const str = rollDice(3, 6)
  const con = rollDice(3, 6)
  const siz = rollDice(2, 6) + 6
  const int_val = rollDice(2, 6) + 6
  const pow = rollDice(3, 6)
  const dex = rollDice(3, 6)
  const app = rollDice(3, 6)
  const edu = rollDice(3, 6) + 3
  const luk = rollDice(3, 6)

  return { str, con, siz, int_val, pow, dex, app, edu, luk }
}

// 職業技能点計算
export function calcOccupationSkillPoints(edu: number): number {
  return edu * 20
}

// 趣味技能点計算
export function calcHobbySkillPoints(int_val: number): number {
  return int_val * 10
}

// デフォルトキャラクターデータ
export function getDefaultCharacter(): Partial<CharacterFormData> {
  const chars = { str: 10, con: 10, siz: 13, int_val: 13, pow: 10, dex: 10, app: 10, edu: 14, luk: 10 }
  const derived = calcDerivedStats(chars)
  return {
    name: '',
    player_name: '',
    age: 20,
    sex: '',
    occupation: '',
    hometown: '',
    school: '',
    ...chars,
    current_hp: derived.hp,
    current_mp: derived.mp,
    current_san: derived.san,
    skills: getDefaultSkills(chars.edu, chars.dex),
    weapons: [],
    backstory_description: '',
    backstory_ideology: '',
    backstory_significant_people: '',
    backstory_meaningful_locations: '',
    backstory_treasured_possessions: '',
    backstory_traits: '',
    backstory_injuries: '',
    backstory_phobias: '',
    backstory_arcane_tomes: '',
    backstory_encounters: '',
    possessions: '',
    notes: '',
    is_public: false,
  }
}
