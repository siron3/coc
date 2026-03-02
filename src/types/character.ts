// クトゥルフ神話TRPG 6版 キャラクターシート型定義

export interface Skill {
  name: string;
  base: number;         // 基本値
  occupation: number;   // 職業技能点
  hobby: number;        // 趣味技能点
  growth: number;       // 成長
  other: number;        // その他
  checked: boolean;     // 成長チェック
}

export interface Weapon {
  name: string;         // 武器名
  skill_name: string;   // 使用技能
  damage: string;       // ダメージ
  range: string;        // 射程
  attacks: number;      // 攻撃回数
  ammo: string;         // 装弾数
  malfunction: string;  // 故障ナンバー
}

export interface CharacterFormData {
  // Basic Info
  name: string;
  player_name: string;
  age: number;
  sex: string;
  occupation: string;
  hometown: string;
  school: string;

  // Characteristics (能力値)
  str: number;    // 筋力
  con: number;    // 体力
  siz: number;    // 体格
  int_val: number; // 知性
  pow: number;    // 意志力
  dex: number;    // 敏捷性
  app: number;    // 外見
  edu: number;    // 教育
  luk: number;    // 幸運

  // Current derived stats
  current_hp: number;   // 現在HP
  current_mp: number;   // 現在MP
  current_san: number;  // 現在SAN

  // Skills
  skills: Skill[];

  // Weapons
  weapons: Weapon[];

  // Backstory
  backstory_description: string;         // 描写
  backstory_ideology: string;            // 思想・信念
  backstory_significant_people: string;  // 重要な人々
  backstory_meaningful_locations: string; // 意味のある場所
  backstory_treasured_possessions: string; // 宝物
  backstory_traits: string;              // 特徴
  backstory_injuries: string;            // 傷・傷跡・病気
  backstory_phobias: string;             // 恐怖症・マニア
  backstory_arcane_tomes: string;        // 秘伝・魔導書
  backstory_encounters: string;          // 遭遇した存在

  // Misc
  possessions: string;  // 所持品・装備
  notes: string;        // メモ
  image_url?: string;
  is_public: boolean;
}

export interface Character extends CharacterFormData {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

// Derived stats calculated from characteristics
export interface DerivedStats {
  hp: number;           // 最大HP = (CON + SIZ) / 2
  mp: number;           // 最大MP = POW
  san: number;          // 最大SAN = POW × 5
  idea: number;         // アイデア = INT × 5
  luck: number;         // 幸運 = LUK × 5
  know: number;         // 知識 = EDU × 5
  damage_bonus: string; // ダメージボーナス
}

export type CharacterSummary = Pick<Character, 'id' | 'name' | 'player_name' | 'occupation' | 'age' | 'image_url' | 'created_at' | 'updated_at' | 'is_public'>;
