import * as migration_20261204_094013_initial from './20261204_094013_initial';

export const migrations = [
  {
    up: migration_20261204_094013_initial.up,
    down: migration_20261204_094013_initial.down,
    name: '20261204_094013_initial'
  },
];
