export type Language = 'en' | 'ar';
export type OperatingMode = 'beginner' | 'pro';
export type UnitSystem = 'm' | 'cm' | 'ft';
export type ThemeMode = 'light' | 'dark';

export type AppSection =
  | 'home'
  | 'new_project'
  | 'editor'
  | 'components'
  | 'templates'
  | 'materials'
  | 'quantities'
  | 'gallery'
  | 'settings';

export type ViewMode =
  | '3d'
  | 'plan2d'
  | 'elevation_front'
  | 'elevation_side'
  | 'section';

export type CameraPreset =
  | 'perspective'
  | 'top'
  | 'front'
  | 'rear'
  | 'left'
  | 'right'
  | 'walkthrough';

export type TransformTool = 'select' | 'move' | 'rotate' | 'scale';

export type ElementCategory =
  | 'foundations'
  | 'columns'
  | 'walls'
  | 'beams'
  | 'slabs'
  | 'roofs'
  | 'stairs'
  | 'openings'
  | 'steel'
  | 'mep'
  | 'exterior'
  | 'landscape';

export type ElementType =
  // Foundations
  | 'isolated_footing'
  | 'strip_foundation'
  | 'raft_foundation'
  // Columns
  | 'concrete_column'
  | 'steel_column'
  | 'circular_column'
  // Walls
  | 'external_wall'
  | 'internal_wall'
  | 'brick_wall'
  | 'block_wall'
  | 'concrete_wall'
  // Beams & Frames
  | 'concrete_beam'
  | 'steel_girder'
  | 'portal_frame'
  // Slabs
  | 'concrete_slab'
  | 'flat_slab'
  | 'ribbed_slab'
  // Roofs & Ceilings
  | 'flat_roof'
  | 'gable_roof'
  | 'hip_roof'
  | 'ceiling_panel'
  // Staircases
  | 'straight_stair'
  | 'curved_stair'
  | 'spiral_stair'
  // Doors, Windows & Openings
  | 'single_door'
  | 'double_door'
  | 'sliding_door'
  | 'window_standard'
  | 'window_panoramic'
  | 'opening_arch'
  // Reinforcement & Structural Steel
  | 'rebar_cage'
  | 'rebar_mesh'
  | 'steel_truss'
  | 'steel_brace'
  // MEP (Plumbing, Drainage, Electrical)
  | 'water_tank'
  | 'drain_pipe'
  | 'septic_chamber'
  | 'electrical_panel'
  | 'light_fixture'
  | 'hvac_unit'
  // Exterior, Facades, Fences, Roads
  | 'facade_panel'
  | 'balcony_railing'
  | 'fence_section'
  | 'road_segment'
  | 'sidewalk'
  // Landscaping
  | 'tree_broadleaf'
  | 'tree_palm'
  | 'hedge_row'
  | 'lawn_patch'
  | 'patio_deck';

export type MaterialId =
  | 'concrete'
  | 'concrete_dark'
  | 'brick_red'
  | 'block_cmu'
  | 'stucco_white'
  | 'stucco_sand'
  | 'limestone'
  | 'granite'
  | 'marble_cream'
  | 'wood_oak'
  | 'wood_walnut'
  | 'steel_brushed'
  | 'steel_dark'
  | 'aluminum'
  | 'glass_clear'
  | 'glass_tinted'
  | 'roof_terracotta'
  | 'roof_slate'
  | 'asphalt'
  | 'grass'
  | 'pvc_pipe'
  | 'rebar_rust';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Dimensions {
  width: number;  // X size in meters
  height: number; // Y size in meters
  depth: number;  // Z size in meters
}

export interface BuildingElement {
  id: string;
  type: ElementType;
  category: ElementCategory;
  name: string;
  floorId: string;
  position: Vec3;       // Bottom-center pivot in world meters
  rotation: Vec3;       // Euler radians (primarily Y)
  dimensions: Dimensions;
  materialId: MaterialId;
  colorOverride?: string;
  locked?: boolean;
  hidden?: boolean;
  metadata?: Record<string, string | number | boolean>;
}

export interface FloorLevel {
  id: string;
  index: number;
  name: string;
  elevation: number; // Base Y in meters
  height: number;    // Story height in meters
  visible: boolean;
}

export interface LandConfig {
  width: number;  // meters (X)
  depth: number;  // meters (Z)
  showBoundary: boolean;
}

export interface MaterialPrices {
  concretePerM3: number;
  brickPerUnit: number;
  blockPerUnit: number;
  rebarPerKg: number;
  paintPerM2: number;
  flooringPerM2: number;
  roofingPerM2: number;
  steelRatioKgPerM3: number; // User-provided ratio for estimation; 0 means omit rebar estimate
  currency: string;
}

export interface ProjectSnapshotVersion {
  id: string;
  savedAt: string;
  label: string;
  elementCount: number;
  elements: BuildingElement[];
  floors: FloorLevel[];
  land: LandConfig;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  templateId?: string;
  createdAt: string;
  updatedAt: string;
  thumbnailDataUrl?: string;
  land: LandConfig;
  floors: FloorLevel[];
  elements: BuildingElement[];
  prices: MaterialPrices;
  versions?: ProjectSnapshotVersion[];
}

export interface StudioSettings {
  language: Language;
  mode: OperatingMode;
  units: UnitSystem;
  theme: ThemeMode;
  snapEnabled: boolean;
  snapSize: number; // meters
  autoAlignWalls: boolean;
  showGrid: boolean;
  showDimensions: boolean;
  showShadows: boolean;
  defaultMaterial: MaterialId;
  activeSectionPreset?: string;
}

export interface ComponentSpec {
  type: ElementType;
  category: ElementCategory;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  defaultDimensions: Dimensions;
  defaultMaterial: MaterialId;
  beginnerFeatured?: boolean;
  presets?: Array<{ label: string; dimensions: Dimensions }>;
  snapMode?: 'ground' | 'floor' | 'beam' | 'wall' | 'free';
}

export interface MaterialSpec {
  id: MaterialId;
  nameEn: string;
  nameAr: string;
  category: 'structural' | 'masonry' | 'finishing' | 'metal' | 'glass' | 'roof' | 'site';
  colorHex: string;
  roughness: number;
  metalness: number;
  descEn: string;
  descAr: string;
  pattern: 'concrete' | 'brick' | 'block' | 'plaster' | 'stone' | 'wood' | 'metal' | 'glass' | 'tile' | 'asphalt' | 'grass' | 'plain';
}

export interface TemplateSpec {
  id: string;
  category: 'residential' | 'commercial' | 'industrial' | 'structural';
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  floors: number;
  footprintWidth: number;
  footprintDepth: number;
  difficulty: 'easy' | 'intermediate' | 'advanced';
  accentColor: string;
  build: () => {
    land: LandConfig;
    floors: FloorLevel[];
    elements: BuildingElement[];
  };
}

export interface QuantityReport {
  concreteVolumeM3: number;
  foundationConcreteM3: number;
  columnConcreteM3: number;
  beamConcreteM3: number;
  slabConcreteM3: number;
  wallVolumeM3: number;
  grossWallAreaM2: number;
  openingDeductionM2: number;
  netWallAreaM2: number;
  estimatedBlocks: number;
  estimatedBricks: number;
  floorAreaM2: number;
  roofAreaM2: number;
  finishingPaintAreaM2: number;
  doorCount: number;
  windowCount: number;
  columnCount: number;
  beamCount: number;
  stairCount: number;
  rebarKg: number | null; // null unless user provides steelRatioKgPerM3 > 0
  costs: {
    concrete: number;
    masonry: number;
    rebar: number | null;
    paint: number;
    flooring: number;
    roofing: number;
    total: number;
  };
  elementCountsByCategory: Record<ElementCategory, number>;
}
