// The scene on each blog post's cover, keyed by slug. Each scene shows the
// thing the article is about (a website, an app, a dashboard, a checklist…)
// with sample content for a placeholder business.

import { appCovers } from './covers-apps.mjs';
import { globalCovers } from './covers-global.mjs';
import { growthCovers } from './covers-growth.mjs';
import { softwareCovers } from './covers-software.mjs';
import { webCovers } from './covers-web.mjs';

export const covers = { ...webCovers, ...appCovers, ...softwareCovers, ...growthCovers, ...globalCovers };
