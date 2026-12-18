import { photoPointToPosition, tourPhotoPoints } from "./tour-positions";

export const cinematicSpaces = [
  { title: "المساحة الكبيرة", type: "قاعة مرنة", lead: "لما العدد يكبر… منكبر المساحة!", text: "اجتماعات، تدريبات، عروض، فعاليات وأكثر — والمساحة بتتغيّر حسب احتياجكم.", yaw: 0 },
  { title: "المكتب", type: "الاستقبال والإدارة", lead: "هون بتنظّم كل تفصيلة!", text: "استقبال، تنسيق، ومتابعة… من المكتب بتُدار الزيارات والطلبات وكل تفاصيل اليوم.", yaw: photoPointToPosition(tourPhotoPoints.hallOffice).yaw },
  { title: "الغرس", type: "غرفة التدريب والورشات", lead: "هون بتبدأ الأفكار!", text: "دورات، ورشات، تدريبات واجتماعات… والمساحة متاحة كمان للإيجار.", yaw: photoPointToPosition(tourPhotoPoints.hallGhars).yaw },
  { title: "الخابية", type: "المطبخ والمساحة الاجتماعية", lead: "مش كل شيء تعلّم 😌", text: "مكان للقهوة، الاستراحة، الحكي… وحتى شوي لعب بين النشاطات.", yaw: photoPointToPosition(tourPhotoPoints.hallKhabia).yaw },
  { title: "الحصاد", type: "مساحة الطلاب", lead: "هون فيك تركز 🌿", text: "مكان هادي للي بده يركز، يدرس، يشتغل أو ينجز شغله بعيد عن الضجة.", yaw: photoPointToPosition(tourPhotoPoints.hallHasad).yaw },
];

export function cinematicFrame(progress: number) {
  const value = Math.max(0, Math.min(1, progress));
  const yaw = value * Math.PI * 2;
  let chapter = 0;
  let closest = Infinity;
  cinematicSpaces.forEach((space, index) => {
    const distance = Math.abs(Math.atan2(Math.sin(yaw - space.yaw), Math.cos(yaw - space.yaw)));
    if (distance < closest) { closest = distance; chapter = index; }
  });
  return {
    yaw,
    chapter,
    readyToExplore: value === 1,
  };
}