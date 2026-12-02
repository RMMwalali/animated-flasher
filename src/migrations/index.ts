import * as migration_20261109_190403_initial from './20261109_190403_initial';
import * as migration_20261113_153026_welcome_stage from './20261113_153026_welcome_stage';
import * as migration_20261113_161712_licences from './20261113_161712_licences';
import * as migration_20261114_155025_licence_certificate from './20261114_155025_licence_certificate';
import * as migration_20261114_162634_journeys_copy from './20261114_162634_journeys_copy';
import * as migration_20261114_170259_booking_engine from './20261114_170259_booking_engine';
import * as migration_20261114_182516_seo_controls from './20261114_182516_seo_controls';
import * as migration_20261114_185147_integrations from './20261114_185147_integrations';
import * as migration_20261115_041057_inbox from './20261115_041057_inbox';
import * as migration_20261116_060921_remove_welcome_sound from './20261116_060921_remove_welcome_sound';
import * as migration_20261116_061208_home_title from './20261116_061208_home_title';
import * as migration_20261116_082858_traveller_details from './20261116_082858_traveller_details';
import * as migration_20261116_084744_live_chat from './20261116_084744_live_chat';
import * as migration_20261116_132510_remove_whatsapp_and_sample_banner from './20261116_132510_remove_whatsapp_and_sample_banner';
import * as migration_20261202_054210_brand_logo_colours from './20261202_054210_brand_logo_colours';

export const migrations = [
  {
    up: migration_20261109_190403_initial.up,
    down: migration_20261109_190403_initial.down,
    name: '20261109_190403_initial',
  },
  {
    up: migration_20261113_153026_welcome_stage.up,
    down: migration_20261113_153026_welcome_stage.down,
    name: '20261113_153026_welcome_stage',
  },
  {
    up: migration_20261113_161712_licences.up,
    down: migration_20261113_161712_licences.down,
    name: '20261113_161712_licences',
  },
  {
    up: migration_20261114_155025_licence_certificate.up,
    down: migration_20261114_155025_licence_certificate.down,
    name: '20261114_155025_licence_certificate',
  },
  {
    up: migration_20261114_162634_journeys_copy.up,
    down: migration_20261114_162634_journeys_copy.down,
    name: '20261114_162634_journeys_copy',
  },
  {
    up: migration_20261114_170259_booking_engine.up,
    down: migration_20261114_170259_booking_engine.down,
    name: '20261114_170259_booking_engine',
  },
  {
    up: migration_20261114_182516_seo_controls.up,
    down: migration_20261114_182516_seo_controls.down,
    name: '20261114_182516_seo_controls',
  },
  {
    up: migration_20261114_185147_integrations.up,
    down: migration_20261114_185147_integrations.down,
    name: '20261114_185147_integrations',
  },
  {
    up: migration_20261115_041057_inbox.up,
    down: migration_20261115_041057_inbox.down,
    name: '20261115_041057_inbox',
  },
  {
    up: migration_20261116_060921_remove_welcome_sound.up,
    down: migration_20261116_060921_remove_welcome_sound.down,
    name: '20261116_060921_remove_welcome_sound',
  },
  {
    up: migration_20261116_061208_home_title.up,
    down: migration_20261116_061208_home_title.down,
    name: '20261116_061208_home_title',
  },
  {
    up: migration_20261116_082858_traveller_details.up,
    down: migration_20261116_082858_traveller_details.down,
    name: '20261116_082858_traveller_details',
  },
  {
    up: migration_20261116_084744_live_chat.up,
    down: migration_20261116_084744_live_chat.down,
    name: '20261116_084744_live_chat',
  },
  {
    up: migration_20261116_132510_remove_whatsapp_and_sample_banner.up,
    down: migration_20261116_132510_remove_whatsapp_and_sample_banner.down,
    name: '20261116_132510_remove_whatsapp_and_sample_banner',
  },
  {
    up: migration_20261202_054210_brand_logo_colours.up,
    down: migration_20261202_054210_brand_logo_colours.down,
    name: '20261202_054210_brand_logo_colours'
  },
];
