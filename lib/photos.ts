/**
 * Curated, free-to-use photography from Pexels (no attribution required
 * under the Pexels License: https://www.pexels.com/license/).
 * Each entry links back to its source page for reference/replacement.
 */
function pexels(id: number, w = 1600) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

export const photos = {
  // Hero / brand
  heroAgbada: pexels(8526759), // pexels.com/photo/a-man-wearing-an-agbada-8526759
  founderCutting: pexels(5830663), // pexels.com/photo/man-cutting-fabric-5830663
  founderPortrait: pexels(19039168), // pexels.com/photo/portrait-of-an-african-man-19039168
  tailorCuttingFabric: pexels(6765056), // pexels.com/photo/a-tailor-man-cutting-fabric-6765056
  handStitching: pexels(821735), // pexels.com/photo/closeup-photography-of-presser-foot-of-sewing-machine-821735

  // About — "why choose us" 4-grid
  fabricWall: pexels(35536122), // pexels.com/photo/vibrant-market-scene-with-colorful-fabrics-35536122
  garmentsOnRail: pexels(5424922), // pexels.com/photo/clothes-racks-in-a-boutique-5424922
  sewingMachineDetail: pexels(15113258), // pexels.com/photo/sewing-machine-in-close-up-15113258
  clientFitting: pexels(6765514), // pexels.com/photo/a-tailor-measuring-his-client-using-a-tape-measure-6765514

  // Services
  serviceCustomDesign: pexels(6765056), // tailor cutting fabric
  serviceAlterations: pexels(6766284), // pexels.com/photo/couturier-measuring-a-suit-s-lapel-6766284
  serviceConsultation: pexels(6593778), // pexels.com/photo/women-choosing-clothes-from-a-clothing-rack-6593778

  // Portfolio
  portfolioTraditionalAgbada: pexels(31485635), // regal man in agbada, Abuja
  portfolioCorporateSuit: pexels(19098114), // portrait of a young man in a suit
  portfolioBridalGown: pexels(5310630), // happy bride in lace white dress in studio
  portfolioAnkaraCasual: pexels(30247274), // young woman in vibrant African print dress
  portfolioSenatorAlterations: pexels(2973399), // person cutting white cloth
  portfolioBurgundyAsoEbi: pexels(34170510), // elegant portrait of woman in traditional red dress
  portfolioCorporateBlouse: pexels(7139617), // a portrait of a woman in business attire
  portfolioBridalParty: pexels(9041817), // the bride and her bridesmaids

  // Testimonials (headshots)
  testimonialWoman1: pexels(30004322, 400), // professional headshot of smiling woman
  testimonialMan1: pexels(30884779, 400), // portrait of a smiling man in Mabopane
  testimonialWoman2: pexels(20209020, 400), // smiling African businesswoman in office
  testimonialMan2: pexels(8543078, 400), // smiling man in white crew neck shirt
  testimonialWoman3: pexels(34027412, 400), // confident businesswoman in modern office
  testimonialMan3: pexels(19039168, 400), // portrait of an African man

  // CTA / texture
  embroideryDetail: pexels(33952439), // vintage Singer sewing machine with gold embroidery
  goldFabricSwatch: pexels(7232843), // pexels.com/photo/a-gold-elegant-looking-fabric-7232843
  storefrontExterior: pexels(16122930), // pexels.com/photo/exterior-of-a-clothing-store-16122930
  mannequinsDisplay: pexels(12729102), // pexels.com/photo/clothing-boutique-for-men-12729102

  // Blog
  blogFabricFlatlay: pexels(9302046), // measuring tape on the hands of a person
  blogAlterations: pexels(6766284), // couturier measuring a suit's lapel
  blogBridalTimeline: pexels(16910979), // bride in wedding dress
} as const;
