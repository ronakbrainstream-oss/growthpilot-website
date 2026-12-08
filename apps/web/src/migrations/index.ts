import * as migration_20261204_094013_initial from './20261204_094013_initial';
import * as migration_20261204_124044_articles_cases from './20261204_124044_articles_cases';
import * as migration_20261204_131810_services_engines from './20261204_131810_services_engines';
import * as migration_20261208_102000_careers_applications_lead_phone from './20261208_102000_careers_applications_lead_phone';

export const migrations = [
  {
    up: migration_20261204_094013_initial.up,
    down: migration_20261204_094013_initial.down,
    name: '20261204_094013_initial',
  },
  {
    up: migration_20261204_124044_articles_cases.up,
    down: migration_20261204_124044_articles_cases.down,
    name: '20261204_124044_articles_cases',
  },
  {
    up: migration_20261204_131810_services_engines.up,
    down: migration_20261204_131810_services_engines.down,
    name: '20261204_131810_services_engines',
  },
  {
    up: migration_20261208_102000_careers_applications_lead_phone.up,
    down: migration_20261208_102000_careers_applications_lead_phone.down,
    name: '20261208_102000_careers_applications_lead_phone'
  },
];
