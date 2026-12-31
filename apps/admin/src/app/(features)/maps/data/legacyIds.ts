/**
 * Bridges the svg-world-maps region codes to the ids that map content was
 * stored with before the package was introduced (the hand-written SVG maps
 * used SimpleMaps-style numeric ids, see `@/config/maps`).
 *
 * Content in the database stores `country` and `province` as these legacy
 * ids, and the admin form (EditMapsForm / getProvinceData) still writes them,
 * so every region of these eight countries resolves back to its legacy id.
 *
 * Notes:
 * - Greenland: the package still ships the pre-2018 municipality
 *   "Qaasuitsup" (GLQA); it maps to legacy "Avannaata" (1). Legacy
 *   "Qeqertalik" (3) has no region of its own on the new map, and the
 *   national park (GLUO) has no legacy id.
 */
export interface LegacyCountry {
   /** Legacy country id (`country` field of map content). */
   countryId: string;
   /** svg-world-maps region code -> legacy province id. */
   provinces: Record<string, string>;
}

export const LEGACY_MAP_IDS: Record<string, LegacyCountry> = {
   AF: {
      countryId: '1',
      provinces: {
         'AF-BDS': '1', // Badakhshan
         'AF-TAK': '31', // Takhar
         'AF-KDZ': '19', // Kunduz
         'AF-BAL': '4', // Balkh
         'AF-JOW': '13', // Jawzjan
         'AF-FYB': '8', // Faryab
         'AF-BDG': '2', // Badghis
         'AF-HER': '12', // Hirat
         'AF-NIM': '23', // Nimroz
         'AF-FRA': '7', // Farah
         'AF-KNR': '18', // Kunar
         'AF-NUR': '24', // Nuristan
         'AF-NAN': '22', // Nangarhar
         'AF-KHO': '17', // Khost
         'AF-PKA': '25', // Paktya
         'AF-PIA': '26', // Paktika
         'AF-ZAB': '34', // Zabul
         'AF-KAN': '15', // Kandahar
         'AF-HEL': '11', // Hilmand
         'AF-URU': '32', // Uruzgan
         'AF-GHA': '9', // Ghazni
         'AF-PAN': '27', // Panjshayr
         'AF-KAB': '14', // Kabul
         'AF-LAG': '20', // Laghman
         'AF-LOG': '21', // Logar
         'AF-KAP': '16', // Kapisa
         'AF-WAR': '33', // Wardak
         'AF-BAM': '5', // Bamyan
         'AF-PAR': '28', // Parwan
         'AF-SAR': '30', // Sari Pul
         'AF-GHO': '10', // Ghor
         'AF-BGL': '3', // Baghlan
         'AF-SAM': '29', // Samangan
         'AF-DAY': '6', // Daykundi
      },
   },
   AL: {
      countryId: '2',
      provinces: {
         AL09: '9', // Dibër
         AL07: '7', // Kukës
         AL06: '6', // Korçë
         AL03: '3', // Elbasan
         AL05: '5', // Gjirokastër
         AL12: '12', // Vlorë
         AL10: '10', // Shkodër
         AL04: '4', // Fier
         AL11: '11', // Tiranë
         AL02: '2', // Durrës
         AL08: '8', // Lezhë
         AL01: '1', // Berat
      },
   },
   DZ: {
      countryId: '3',
      provinces: {
         DZ54: '54', // Timimoun
         DZ44: '44', // Ain-Defla
         DZ46: '46', // Ain-Temouchent
         DZ16: '16', // Alger
         DZ23: '23', // Annaba
         DZ05: '5', // Batna
         DZ08: '8', // Bechar
         DZ06: '6', // Bejaia
         DZ07: '7', // Biskra
         DZ09: '9', // Blida
         DZ34: '34', // Bordj Bou Arrer
         DZ10: '10', // Bouira
         DZ35: '35', // Boumerdes
         DZ02: '2', // Chlef
         DZ25: '25', // Constantine
         DZ17: '17', // Djelfa
         DZ36: '36', // El-Tarf
         DZ32: '32', // El Bayadh
         DZ49: '49', // El M'Ghair
         DZ47: '47', // Ghardaia
         DZ24: '24', // Guelma
         DZ33: '33', // Illizi
         DZ18: '18', // Jijel
         DZ40: '40', // Khenchela
         DZ03: '3', // Laghouat
         DZ28: '28', // M'Sila
         DZ29: '29', // Mascara
         DZ26: '26', // Medea
         DZ43: '43', // Mila
         DZ27: '27', // Mostaganem
         DZ45: '45', // Naama
         DZ31: '31', // Oran
         DZ55: '55', // Touggourt
         DZ04: '4', // Oum El Bouaghi
         DZ48: '48', // Relizane
         DZ20: '20', // Saida
         DZ19: '19', // Setif
         DZ22: '22', // Sidi Bel Abbes
         DZ21: '21', // Skikda
         DZ41: '41', // Souk-Ahras
         DZ57: '57', // In Salah
         DZ12: '12', // Tebessa
         DZ14: '14', // Tiaret
         DZ37: '37', // Tindouf
         DZ42: '42', // Tipaza
         DZ38: '38', // Tissemsilt
         DZ15: '15', // Tizi Ouzou
         DZ13: '13', // Tlemcen
         DZ53: '53', // Béni Abbès
         DZ50: '50', // El Menia
         DZ52: '52', // Bordj Baji Mokhtar
         DZ01: '1', // Adrar
         DZ30: '30', // Ouargla
         DZ39: '39', // El Oued
         DZ11: '11', // Tamanrasset
         DZ56: '56', // Djanet
         DZ58: '58', // In Guezzam
         DZ51: '51', // Ouled Djellal
      },
   },
   AD: {
      countryId: '4',
      provinces: {
         AD05: '5', // Ordino
         AD02: '2', // Canillo
         AD03: '3', // Encamp
         AD04: '4', // La Massana
         AD06: '6', // Sant Julià de Lòria
         AD08: '8', // Escaldes-Engordany
         AD07: '7', // Andorra la Vella
      },
   },
   DE: {
      countryId: '62',
      provinces: {
         'DE-BB': '4', // Brandenburg
         'DE-BE': '3', // Berlin
         'DE-BW': '1', // Baden-Württemberg
         'DE-BY': '2', // Bayern
         'DE-HB': '5', // Bremen
         'DE-HE': '7', // Hessen
         'DE-HH': '6', // Hamburg
         'DE-MV': '9', // Mecklenburg-Vorpommern
         'DE-NI': '8', // Niedersachsen
         'DE-NW': '10', // Nordrhein-Westfalen
         'DE-RP': '11', // Rheinland-Pfalz
         'DE-SH': '15', // Schleswig-Holstein
         'DE-SL': '12', // Saarland
         'DE-SN': '13', // Sachsen
         'DE-ST': '14', // Sachsen-Anhalt
         'DE-TH': '16', // Thüringen
      },
   },
   GL: {
      countryId: '200',
      provinces: {
         GLSM: '5', // Kommuneqarfik Sermersooq
         GLQA: '1', // Qaasuitsup Kommunia
         GLQE: '4', // Qeqqata Kommunia
         GLKU: '2', // Kommune Kujalleq
      },
   },
   IS: {
      countryId: '73',
      provinces: {
         IS7: '7', // Austurland
         IS8: '8', // Suðurland
         IS2: '2', // Suðurnes
         IS1: '1', // Höfuðborgarsvæði
         IS3: '3', // Vesturland
         IS4: '4', // Vestfirðir
         IS5: '5', // Norðurland vestra
         IS6: '6', // Norðurland eystra
      },
   },
   SE: {
      countryId: '160',
      provinces: {
         SEBD: '3', // Norrbotten
         SEAC: '2', // Västerbotten
         SEZ: '21', // Jämtland
         SEW: '18', // Dalarna
         SES: '15', // Värmland
         SEO: '14', // Västra Götaland
         SEY: '20', // Västernorrland
         SEX: '19', // Gävleborg
         SEC: '4', // Uppsala
         SEAB: '1', // Stockholm
         SED: '5', // Södermanland
         SEE: '6', // Östergötland
         SEH: '9', // Kalmar
         SEK: '11', // Blekinge
         SEM: '12', // Skåne
         SEN: '13', // Halland
         SEI: '10', // Gotland
         SEU: '17', // Västmanland
         SEF: '7', // Jönköping
         SET: '16', // Orebro
         SEG: '8', // Kronoberg
      },
   },
};
