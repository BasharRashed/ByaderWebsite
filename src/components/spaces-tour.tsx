import { useEffect, useRef, useState, type ComponentType } from "react";
import panoMainHall from "@/assets/pano-main-hall.jpg";
import panoAlKhabia from "@/assets/pano-al-khabia.jpg";
import panoAlHasad from "@/assets/pano-al-hasad.jpg";
import type { Viewer } from "@photo-sphere-viewer/core";
import { photoPointToPosition, tourPhotoPoints } from "@/lib/tour-positions";
import { cinematicFrame, cinematicSpaces } from "@/lib/tour-cinematic";
import { Button } from "@/components/ui/button";
import { Compass, LogOut, X } from "lucide-react";

type MarkerKind = "nav" | "info";

type TourMarkerData = {
  kind: MarkerKind;
  targetRoom?: number;
  icon?: string;
  title?: string;
  description?: string;
};

type TourMarker = {
  id: string;
  html: string;
  size: { width: number; height: number };
  position: { yaw: number; pitch: number };
  anchor: "center center";
  tooltip: string;
  data: TourMarkerData;
};

type TourRoom = {
  name: string;
  type: string;
  icon: string;
  src: string;
  description: string;
  markers: TourMarker[];
};

const doorHtml = (label: string) =>
  `<div class="psv-tour-marker flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-story-foreground/25 bg-story-foreground/10 px-4 py-2 text-sm font-bold text-story-foreground backdrop-blur-md transition-all hover:scale-105 hover:bg-story-foreground/25"><span class="text-base">🚪</span>${label}</div>`;

const infoHtml = (icon: string) =>
  `<div class="psv-tour-marker flex size-12 cursor-pointer items-center justify-center rounded-full border border-story-foreground/25 bg-story-foreground/15 text-xl text-story-foreground backdrop-blur-md transition-all hover:scale-110 hover:bg-story-foreground/25">${icon}</div>`;

const rooms: TourRoom[] = [
  {
    name: "المساحة الكبيرة",
    type: "قاعة مرنة للفعاليات",
    icon: "🎥",
    src: panoMainHall,
    description:
      "قاعة فسيحة بجدارها الحجري وقوسها الأصيل — اجتماعات، عروض، وفعاليات بمختلف أحجامها.",
    markers: [
      {
        id: "hall-door-khabia",
        html: doorHtml("الخابية"),
        size: { width: 120, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.hallKhabia),
        anchor: "center center",
        tooltip: "ادخل إلى الخابية",
        data: { kind: "nav", targetRoom: 1 },
      },
      {
        id: "hall-door-hasad",
        html: doorHtml("الحصاد"),
        size: { width: 120, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.hallHasad),
        anchor: "center center",
        tooltip: "ادخل إلى الحصاد",
        data: { kind: "nav", targetRoom: 2 },
      },
      {
        id: "hall-door-ghars",
        html: doorHtml("الغرس"),
        size: { width: 120, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.hallGhars),
        anchor: "center center",
        tooltip: "الغرس — الصورة غير متاحة بعد",
        data: { kind: "info", icon: "🎓", title: "الغرس", description: "غرفة التدريب والورشات — صورة الجولة لهذه المساحة غير متاحة بعد." },
      },
      {
        id: "hall-door-office",
        html: doorHtml("المكتب"),
        size: { width: 120, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.hallOffice),
        anchor: "center center",
        tooltip: "المكتب — الصورة غير متاحة بعد",
        data: { kind: "info", icon: "✦", title: "المكتب", description: "مساحة السكرتارية وتنسيق تفاصيل اليوم — صورة الجولة لهذه المساحة غير متاحة بعد." },
      },
      {
        id: "hall-screen",
        html: infoHtml("📽️"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.hallScreen),
        anchor: "center center",
        tooltip: "شاشة العرض",
        data: {
          kind: "info",
          icon: "📽️",
          title: "شاشة العرض",
          description: "شاشة كبيرة للعروض والتدريبات والفعاليات داخل القاعة الكبيرة.",
        },
      },
      {
        id: "hall-seating",
        html: infoHtml("🪑"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.hallSeating),
        anchor: "center center",
        tooltip: "زاوية الجلسة",
        data: {
          kind: "info",
          icon: "🪑",
          title: "زاوية الجلسة",
          description: "جلسة دافئة على السجاد — للقاءات الصغيرة والحكي والاستراحة.",
        },
      },
    ],
  },
  {
    name: "الخابية",
    type: "المطبخ والمساحة الاجتماعية",
    icon: "☕",
    src: panoAlKhabia,
    description:
      "مكان للقهوة والاستراحة والحكي — طاولة طعام كبيرة، مطبخ مجهّز، وحتى طاولة لعب.",
    markers: [
      {
        id: "khabia-door-hall",
        html: doorHtml("المساحة الكبيرة"),
        size: { width: 150, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.khabiaHall),
        anchor: "center center",
        tooltip: "عُد إلى المساحة الكبيرة",
        data: { kind: "nav", targetRoom: 0 },
      },
      {
        id: "khabia-table",
        html: infoHtml("🍽️"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.khabiaTable),
        anchor: "center center",
        tooltip: "طاولة الطعام",
        data: {
          kind: "info",
          icon: "🍽️",
          title: "طاولة الطعام",
          description: "قلب الخابية — لجلسات القهوة والفطور واللقاءات غير الرسمية.",
        },
      },
      {
        id: "khabia-kitchen",
        html: infoHtml("🍳"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.khabiaKitchen),
        anchor: "center center",
        tooltip: "المطبخ",
        data: {
          kind: "info",
          icon: "🍳",
          title: "المطبخ",
          description: "مطبخ مجهّز بالكامل — متاح لفعاليات الطبخ والورشات الصغيرة.",
        },
      },
    ],
  },
  {
    name: "الحصاد",
    type: "مساحة الطلاب",
    icon: "📚",
    src: panoAlHasad,
    description:
      "مساحة هادية للتركيز — مكاتب عمل، سبورة، وإضاءة طبيعية من النوافذ المقوّسة.",
    markers: [
      {
        id: "hasad-door-hall",
        html: doorHtml("المساحة الكبيرة"),
        size: { width: 150, height: 44 },
        position: photoPointToPosition(tourPhotoPoints.hasadHall),
        anchor: "center center",
        tooltip: "عُد إلى المساحة الكبيرة",
        data: { kind: "nav", targetRoom: 0 },
      },
      {
        id: "hasad-board",
        html: infoHtml("🧑‍🏫"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.hasadBoard),
        anchor: "center center",
        tooltip: "السبورة",
        data: {
          kind: "info",
          icon: "🧑‍🏫",
          title: "السبورة",
          description: "سبورة متحركة للجلسات الصغيرة والشروحات والمذاكرة الجماعية.",
        },
      },
      {
        id: "hasad-desks",
        html: infoHtml("💻"),
        size: { width: 48, height: 48 },
        position: photoPointToPosition(tourPhotoPoints.hasadDesks),
        anchor: "center center",
        tooltip: "مكاتب العمل",
        data: {
          kind: "info",
          icon: "💻",
          title: "مكاتب العمل",
          description: "مكاتب فردية للدراسة والعمل الهادئ بعيداً عن الضجة.",
        },
      },
    ],
  },
];

type SelectEvent = { marker: { data?: TourMarkerData } };

export function SpacesTour() {
  const [roomIndex, setRoomIndex] = useState(0);
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const [ViewerComponent, setViewerComponent] = useState<ComponentType<any> | null>(null);
  const markersPluginClass = useRef<any>(null);
  const markersPlugin = useRef<any>(null);
  const [selectedInfo, setSelectedInfo] = useState<TourMarkerData | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [storyChapter, setStoryChapter] = useState(0);
  const [readyToExplore, setReadyToExplore] = useState(false);
  const freeRef = useRef(false);
  const [freeExplore, setFreeExplore] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!viewer || !trackRef.current || !stageRef.current) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const setMode = (free: boolean) => {
      if (freeRef.current === free) return;
      freeRef.current = free;
      setFreeExplore(free);
      setSelectedInfo(null);
      if (!free) setRoomIndex(0);
    };
    if (reducedMotion) {
      setMode(false);
      setReadyToExplore(true);
      return;
    }
    freeRef.current = false;
    setFreeExplore(false);
    setRoomIndex(0);
    setReadyToExplore(false);
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !trackRef.current || !stageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const camera = { progress: 0 };
        const render = () => {
          const frame = cinematicFrame(camera.progress);
          if (!freeRef.current) viewer.rotate({ yaw: frame.yaw, pitch: 0 });
          setStoryChapter(frame.chapter);
          setReadyToExplore(frame.readyToExplore);
        };
        gsap.to(camera, {
          progress: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top top+=64",
            // Keep a final visible dwell area after the handoff, before Workshops.
            end: () => `+=${Math.max(1, (trackRef.current?.offsetHeight ?? 0) - (stageRef.current?.offsetHeight ?? 0) - window.innerHeight * 0.65)}`,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (trigger) => { if (trigger.progress < 1) setMode(false); },
            onEnterBack: () => setMode(false),
          },
        });
        render();
        ScrollTrigger.refresh();
      }, trackRef);
      cleanup = () => context.revert();
    })();
    return () => { cancelled = true; cleanup?.(); };
  }, [viewer, reducedMotion]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [{ ReactPhotoSphereViewer }, { MarkersPlugin }] = await Promise.all([
        import("react-photo-sphere-viewer"),
        import("@photo-sphere-viewer/markers-plugin"),
      ]);
      if (cancelled) return;
      markersPluginClass.current = MarkersPlugin;
      setViewerComponent(() => ReactPhotoSphereViewer);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleReady = (instance: Viewer) => {
    setViewer(instance);
    if (markersPluginClass.current) {
      const plugin = instance.getPlugin(markersPluginClass.current);
      markersPlugin.current = plugin;
      if (plugin) {
        plugin.addEventListener("select-marker" as any, (event: SelectEvent) => {
          const data = (event as unknown as { marker?: { data?: TourMarkerData } }).marker?.data;
          if (!data) return;
          if (!freeRef.current) return;
          if (data.kind === "nav" && typeof data.targetRoom === "number") {
            setRoomIndex(data.targetRoom);
          } else if (data.kind === "info") {
            setSelectedInfo(data);
          }
        });
      }
    }
  };

  useEffect(() => {
    const room = rooms[roomIndex];
    if (markersPlugin.current && room) {
      markersPlugin.current.setMarkers(room.markers);
      if (freeExplore) markersPlugin.current.showAllMarkers();
      else markersPlugin.current.hideAllMarkers();
    }
    setSelectedInfo(null);
  }, [roomIndex, viewer, freeExplore]);

  // MarkersPlugin class is set before ViewerComponent mounts, so an inline
  // (non-memoized) value is enough and always reaches the viewer on creation.
  const plugins = markersPluginClass.current
    ? [[markersPluginClass.current, { markers: rooms[0]?.markers ?? [] }]]
    : [];

  const currentRoom = rooms[roomIndex] ?? rooms[0];
  if (!currentRoom) return null;
  const chapter = cinematicSpaces[storyChapter] ?? cinematicSpaces[0];
  const enterExplore = () => {
    freeRef.current = true;
    setFreeExplore(true);
    setSelectedInfo(null);
  };
  const exitExplore = () => {
    freeRef.current = false;
    setFreeExplore(false);
    setRoomIndex(0);
    setSelectedInfo(null);
    viewer?.rotate({ yaw: 0, pitch: 0 });
    const track = trackRef.current;
    if (track) window.scrollTo({ top: window.scrollY + track.getBoundingClientRect().bottom - 64, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <section id="community" aria-label="مساحات البيدر" className="relative scroll-mt-16 bg-background">
      <div className="mx-auto max-w-6xl bg-background px-5 pb-8 pt-2 text-right sm:px-6 sm:pb-10">
        <h2 className="font-display text-5xl text-primary sm:text-7xl">مساحات البيدر</h2>
      </div>

      <div ref={trackRef} className={reducedMotion ? "relative" : "relative h-[650svh]"}>
      <div ref={stageRef} data-tour-phase={freeExplore ? "explore" : readyToExplore ? "ready" : "cinematic"} className="sticky top-16 h-[calc(100svh-4rem)] min-h-[420px] w-full overflow-hidden bg-brand-dark" dir="rtl">
        <div className={`absolute inset-0 ${freeExplore ? "pointer-events-auto" : "pointer-events-none"}`} inert={!freeExplore}>
        {ViewerComponent ? (
          <ViewerComponent
            src={currentRoom.src}
            navbar={false}
            height="100%"
            width="100%"
            defaultYaw={0}
            defaultZoomLvl={45}
            defaultTransition={{ speed: 0, rotation: false }}
            mousewheel={false}
            touchmoveTwoFingers={true}
            plugins={plugins}
            onReady={handleReady}
            lang={{ loading: "جارٍ تحميل الجولة…", zoom: "تكبير", move: "تحريك", download: "تنزيل" }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-story-muted">
            <span className="animate-pulse text-lg font-bold">جارٍ تحميل الجولة…</span>
          </div>
        )}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-background/80 to-transparent" />
        <div aria-hidden={freeExplore} className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent transition-opacity duration-700 ${freeExplore ? "opacity-0" : "opacity-100"}`}>
          {chapter && <article key={chapter.title} data-story-space={chapter.title} className="absolute inset-x-0 bottom-[18%] mx-auto max-w-6xl px-6 text-right text-story-foreground animate-in fade-in duration-500 sm:px-10">
            <p className="mb-2 text-sm font-bold text-story-highlight">{chapter.type}</p>
            <h3 className="font-display text-4xl leading-tight sm:text-6xl">{chapter.title}</h3>
            <p className="mt-3 max-w-xl font-secondary text-base font-bold text-story-highlight sm:text-xl">{chapter.lead}</p>
            <p className="mt-2 max-w-xl text-base leading-7 text-story-muted sm:text-lg sm:leading-8">{chapter.text}</p>
          </article>}
        </div>

        {readyToExplore && !freeExplore && <div className="absolute inset-x-4 bottom-6 z-20 flex justify-center">
          <Button variant="ghost" size="lg" onClick={enterExplore} className="gap-3 rounded-full border border-story-foreground/30 bg-story-foreground/15 text-story-foreground shadow-lg backdrop-blur-xl hover:bg-story-foreground/25 hover:text-story-foreground"><Compass className="size-5" />اضغط للاستكشاف</Button>
        </div>}

        <div inert={!freeExplore} className={`absolute right-4 left-4 top-4 z-20 flex flex-wrap justify-start gap-2 transition-opacity duration-700 ${freeExplore ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          {rooms.map((room, index) => (
            <Button
              key={room.name}
              type="button"
              variant="ghost"
              aria-pressed={index === roomIndex}
              onClick={() => setRoomIndex(index)}
              className={`rounded-full border px-4 py-2 text-sm font-bold shadow-lg backdrop-blur-md transition-all ${
                index === roomIndex
                   ? "border-story-foreground/40 bg-story-foreground/25 text-story-foreground hover:bg-story-foreground/30"
                   : "border-story-foreground/20 bg-story-foreground/10 text-story-foreground/80 hover:bg-story-foreground/20 hover:text-story-foreground"
              }`}
            >
              <span className="me-1">{room.icon}</span>
              {room.name}
            </Button>
          ))}
          <Button variant="ghost" onClick={exitExplore} className="gap-2 rounded-full border border-story-foreground/30 bg-story-surface/60 text-story-foreground backdrop-blur-md hover:bg-story-foreground/25 hover:text-story-foreground"><LogOut className="size-4" />خروج من الاستكشاف</Button>
        </div>

        <div className={`pointer-events-none absolute bottom-6 right-4 left-4 z-10 flex justify-center transition-opacity duration-700 ${freeExplore ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center gap-3 rounded-full border border-story-foreground/20 bg-story-foreground/10 px-5 py-3 text-sm text-story-foreground backdrop-blur-md"><Compass className="size-5 text-story-highlight" /><span>استكشف بحرّية</span><span className="hidden border-s border-story-foreground/30 ps-3 text-story-muted sm:inline">{currentRoom.type}</span></div>
        </div>

        {selectedInfo?.title && (
          <aside className="absolute left-4 top-1/2 z-30 w-[min(88vw,21rem)] -translate-y-1/2 rounded-lg border border-story-foreground/20 bg-story-surface/60 p-6 text-right text-story-foreground shadow-2xl backdrop-blur-xl">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg border border-story-foreground/25 bg-story-foreground/15 text-2xl">
                {selectedInfo.icon}
              </div>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={() => setSelectedInfo(null)}
                aria-label="إغلاق"
                className="rounded-full border border-story-foreground/25 bg-story-foreground/10 hover:bg-story-foreground/25"
              >
                <X />
              </Button>
            </div>
            <h3 className="font-display text-3xl">{selectedInfo.title}</h3>
            <p className="mt-3 text-sm leading-7 text-story-muted">{selectedInfo.description}</p>
          </aside>
        )}
      </div>
      </div>
    </section>
  );
}
