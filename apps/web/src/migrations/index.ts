import * as migration_20261204_094013_initial from './20261204_094013_initial';
import * as migration_20261204_124044_articles_cases from './20261204_124044_articles_cases';

export const migrations = [
  {
    up: migration_20261204_094013_initial.up,
    down: migration_20261204_094013_initial.down,
    name: '20261204_094013_initial',
  },
  {
    up: migration_20261204_124044_articles_cases.up,
    down: migration_20261204_124044_articles_cases.down,
    name: '20261204_124044_articles_cases'
  },
];
