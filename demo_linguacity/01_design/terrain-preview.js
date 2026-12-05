import { makeTerrain } from './terrain';
import { mountTerrainView } from './terrain-view';

mountTerrainView({
  createTerrain: () => makeTerrain({ showScenery: true, groundPalette: 'earth' }),
  initialView: 'overview',
});
