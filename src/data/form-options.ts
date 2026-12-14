/**
 * Options used by the registration forms. Kept apart from page content so the
 * client form bundle stays small.
 */

/** Business-type options for visitor registration (derived from the brochure visitor profile). */
export const businessTypes = [
  'Furniture manufacturer',
  'Kitchen / cabinet manufacturer',
  'Plywood / panel / particle board producer',
  'Laminate manufacturer or trader',
  'Saw miller / timber processor',
  'Timber importer / merchant',
  'Importer / exporter',
  'Procurement / purchasing',
  'Hardware or fittings manufacturer',
  'Hardware or fittings distributor / dealer',
  'Architect / builder',
  'Interior designer / decorator',
  'Craftsman / carpenter',
  'Government / association',
  'Other',
] as const;
