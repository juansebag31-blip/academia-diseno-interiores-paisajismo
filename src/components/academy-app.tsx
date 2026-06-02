"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { ALL_LESSONS, COURSE_MODULES, getLessonBySlugs, getModuleBySlug } from "@/lib/course/catalog.mjs";
import { calculateProgressStats, findContinueLesson } from "@/lib/progress/progress.mjs";

type Section = "inicio" | "curso" | "clase" | "proyectos" | "inspiracion" | "perfil";
type LessonStatus = "not_started" | "in_progress" | "completed";

type LessonProgress = {
  status: LessonStatus;
  reflection?: string;
  quizAnswers?: string;
  updatedAt: string;
  completedAt?: string;
};

type Lesson = {
  id: string;
  moduleId: string;
  moduleSlug: string;
  moduleTitle: string;
  slug: string;
  title: string;
  order: number;
  objective: string;
  contentPath: string;
  theory: string;
  referenceBrief: string;
  visual: VisualReference;
  practicalCase: string;
  activity: string;
  quiz: string[];
  reflectionPrompt: string;
};

type VisualReference = {
  src: string;
  alt: string;
  caption: string;
};

type StudyVideo = {
  title: string;
  duration: string;
  durationSeconds: number;
  url: string;
  embedUrl: string;
  language: "es";
  source: string;
  note: string;
};

type ModuleStudyContent = {
  summary: string;
  learningGoals: string[];
  keyConcepts: string[];
  workflow: string[];
  practice: string;
  mistakes: string[];
  deliverable: string;
};

type ModuleAssessment = {
  questions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  }>;
};

type CourseModule = {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  studyContent: ModuleStudyContent;
  assessment: ModuleAssessment;
  visual: VisualReference;
  video: StudyVideo;
  lessons: Lesson[];
};

type ProgressStats = {
  completedLessons: number;
  inProgressLessons: number;
  totalLessons: number;
  percentComplete: number;
};

type Project = {
  id: string;
  title: string;
  status: "idea" | "in_progress" | "finished" | "archived";
  spaceType: string;
  notes: string;
  image?: string;
  updatedAt: string;
};

type InspirationItem = {
  id: string;
  title: string;
  category: string;
  notes: string;
  image?: string;
  isFavorite: boolean;
  createdAt: string;
};

type Activity = {
  id: string;
  label: string;
  type: string;
  createdAt: string;
};

type AppState = {
  progress: Record<string, LessonProgress>;
  projects: Project[];
  inspiration: InspirationItem[];
  activities: Activity[];
};

const emptyState: AppState = {
  progress: {},
  projects: [],
  inspiration: [],
  activities: [],
};

const storageKey = "academia-diseno-state-v1";
const courseModules = COURSE_MODULES as CourseModule[];
const allLessons = ALL_LESSONS as Lesson[];
const visualLibrary: VisualReference[] = [
  {
    src: "/images/real-living-room.jpg",
    alt: "Sala de estar real con sofa, mesa auxiliar, luz natural y paleta neutra",
    caption: "Interiores reales: distribucion, punto focal, escala del sofa, luz y relacion entre objetos.",
  },
  {
    src: "/images/real-courtyard-garden.jpg",
    alt: "Patio real con plantas en maceta, banco y composicion de jardin",
    caption: "Paisajismo real: recorridos, macetas, capas vegetales, sombra y zonas de permanencia.",
  },
  {
    src: "/images/real-materials.jpg",
    alt: "Detalle real de madera y piedra en un interior",
    caption: "Materiales reales: piedra, madera, color, contraste y sensacion tactil.",
  },
  {
    src: "/images/real-dining-room.jpg",
    alt: "Comedor real con mesa de vidrio, luminaria, espejo y entrada de luz natural",
    caption: "Comedor real: paleta, espejo, luminaria, escala y atmosfera cotidiana.",
  },
];

const navItems: Array<{ href: string; label: string; icon: string; section: Section }> = [
  { href: "/", label: "Inicio", icon: "I", section: "inicio" },
  { href: "/curso", label: "Curso", icon: "C", section: "curso" },
  { href: "/proyectos", label: "Proyectos", icon: "P", section: "proyectos" },
  { href: "/inspiracion", label: "Inspiración", icon: "F", section: "inspiracion" },
  { href: "/perfil", label: "Perfil", icon: "U", section: "perfil" },
];

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function addActivity(state: AppState, type: string, label: string): AppState {
  return {
    ...state,
    activities: [{ id: uid("activity"), type, label, createdAt: new Date().toISOString() }, ...state.activities].slice(0, 8),
  };
}

function useAcademyState() {
  const [state, setState] = useState<AppState>(emptyState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        setState({ ...emptyState, ...JSON.parse(stored) });
      }
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (ready) {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    }
  }, [ready, state]);

  return [state, setState, ready] as const;
}

export function AcademyApp({
  section,
  moduleSlug,
  lessonSlug,
  projectId,
}: {
  section: Section;
  moduleSlug?: string;
  lessonSlug?: string;
  projectId?: string;
}) {
  const [state, setState, ready] = useAcademyState();
  const stats = useMemo(() => calculateProgressStats(allLessons, state.progress) as ProgressStats, [state.progress]);
  const continueLesson = useMemo(() => findContinueLesson(allLessons, state.progress) as Lesson, [state.progress]);

  function markLesson(lessonId: string, status: LessonStatus, details?: Partial<LessonProgress>) {
    setState((current) => {
      const next = {
        ...current,
        progress: {
          ...current.progress,
          [lessonId]: {
            ...current.progress[lessonId],
            ...details,
            status,
            updatedAt: new Date().toISOString(),
            completedAt: status === "completed" ? new Date().toISOString() : current.progress[lessonId]?.completedAt,
          },
        },
      };
      const lesson = allLessons.find((item) => item.id === lessonId);
      return addActivity(next, "lesson", `${status === "completed" ? "Clase completada" : "Clase iniciada"}: ${lesson?.title ?? "clase"}`);
    });
  }

  async function createProject(formData: FormData) {
    const file = formData.get("image");
    const image = file instanceof File && file.size > 0 ? await readFileAsDataUrl(file) : undefined;
    const project: Project = {
      id: uid("project"),
      title: String(formData.get("title") || "Proyecto sin titulo"),
      status: String(formData.get("status") || "idea") as Project["status"],
      spaceType: String(formData.get("spaceType") || "Interior"),
      notes: String(formData.get("notes") || ""),
      image,
      updatedAt: new Date().toISOString(),
    };
    setState((current) => addActivity({ ...current, projects: [project, ...current.projects] }, "project", `Proyecto creado: ${project.title}`));
  }

  async function createInspiration(formData: FormData) {
    const file = formData.get("image");
    const image = file instanceof File && file.size > 0 ? await readFileAsDataUrl(file) : undefined;
    const item: InspirationItem = {
      id: uid("inspiration"),
      title: String(formData.get("title") || "Referencia visual"),
      category: String(formData.get("category") || "Interiores"),
      notes: String(formData.get("notes") || ""),
      image,
      isFavorite: false,
      createdAt: new Date().toISOString(),
    };
    setState((current) => addActivity({ ...current, inspiration: [item, ...current.inspiration] }, "inspiration", `Inspiración guardada: ${item.title}`));
  }

  function toggleFavorite(id: string) {
    setState((current) => ({
      ...current,
      inspiration: current.inspiration.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)),
    }));
  }

  return (
    <div className="min-h-screen bg-[#f6efe5]/70">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="no-print sticky top-0 hidden h-screen w-72 border-r border-stone-300/70 bg-[#fff8ef]/92 px-5 py-6 shadow-[12px_0_40px_rgba(68,64,60,0.08)] backdrop-blur lg:block">
          <Brand />
          <SidebarVisual />
          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.href} item={item} active={section === item.section || (section === "clase" && item.section === "curso")} />
            ))}
          </nav>
          <div className="mt-8 rounded-lg border border-teal-100 bg-teal-50/85 p-4 text-sm text-teal-950 shadow-sm">
            <p className="font-semibold">Progreso</p>
            <p className="mt-1">{stats.completedLessons} de {stats.totalLessons} clases</p>
            <ProgressBar value={stats.percentComplete} />
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-24 lg:pb-0">
          <div className="no-print sticky top-0 z-10 border-b border-stone-300/60 bg-[#fff8ef]/92 px-4 py-4 shadow-sm backdrop-blur lg:hidden">
            <Brand compact />
          </div>
          <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
            {!ready ? <Panel title="Cargando academia" /> : null}
            {ready && section === "inicio" ? <HomeView stats={stats} continueLesson={continueLesson} state={state} /> : null}
            {ready && section === "curso" ? <CourseView progress={state.progress} moduleSlug={moduleSlug} /> : null}
            {ready && section === "clase" && moduleSlug && lessonSlug ? (
              <LessonView moduleSlug={moduleSlug} lessonSlug={lessonSlug} progress={state.progress} markLesson={markLesson} />
            ) : null}
            {ready && section === "proyectos" ? <ProjectsView projects={state.projects} createProject={createProject} projectId={projectId} /> : null}
            {ready && section === "inspiracion" ? <InspirationView items={state.inspiration} createInspiration={createInspiration} toggleFavorite={toggleFavorite} /> : null}
            {ready && section === "perfil" ? <ProfileView stats={stats} state={state} /> : null}
          </div>
        </main>
      </div>
      <nav className="no-print fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-stone-300/70 bg-[#fff8ef]/94 px-1 py-2 shadow-[0_-8px_24px_rgba(28,25,23,0.08)] backdrop-blur lg:hidden">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 rounded-md px-1 py-2 text-xs ${section === item.section || (section === "clase" && item.section === "curso") ? "bg-teal-50 text-teal-800" : "text-stone-600"}`}>
            <span className="grid h-6 w-6 place-items-center rounded-full border border-current text-[11px] font-semibold">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <PwaRegister />
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Academia personal</p>
      <h1 className={`${compact ? "text-xl" : "text-2xl"} mt-1 font-semibold leading-tight text-stone-950`}>Diseño de Interiores y Paisajismo</h1>
    </div>
  );
}

function SidebarVisual() {
  return (
    <div className="mt-5 overflow-hidden rounded-lg border border-stone-200 bg-stone-900 shadow-sm">
      <div
        className="min-h-36 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(28, 25, 23, 0.04), rgba(28, 25, 23, 0.52)), url('/images/backgrounds/studio-dining.webp')",
        }}
      >
        <div className="flex min-h-36 items-end p-4">
          <p className="rounded-md bg-white/90 px-3 py-2 text-xs font-semibold leading-snug text-stone-900 shadow-sm">
            Referencia diaria: proporciÃ³n, arte, mobiliario y atmÃ³sfera.
          </p>
        </div>
      </div>
    </div>
  );
}

function NavLink({ item, active }: { item: (typeof navItems)[number]; active: boolean }) {
  return (
    <Link href={item.href} className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium ${active ? "bg-teal-700 text-white shadow-sm" : "text-stone-700 hover:bg-white/80"}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full border border-current text-xs">{item.icon}</span>
      {item.label}
    </Link>
  );
}

function HomeView({ stats, continueLesson, state }: { stats: ProgressStats; continueLesson: Lesson; state: AppState }) {
  return (
    <div className="grid gap-5">
      <HeroPanel stats={stats} continueLesson={continueLesson} />
      <Panel title="Continuar donde quedó" action={<LinkButton href={`/curso/${continueLesson.moduleSlug}/${continueLesson.slug}`}>Continuar</LinkButton>}>
        <p className="text-sm text-stone-500">{continueLesson.moduleTitle}</p>
        <h2 className="mt-1 text-2xl font-semibold text-stone-950">{continueLesson.title}</h2>
        <p className="mt-3 text-stone-700">{continueLesson.objective}</p>
      </Panel>
      <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <Panel title="Progreso general">
          <div className="flex items-end justify-between">
            <strong className="text-4xl">{stats.percentComplete}%</strong>
            <span className="text-sm text-stone-500">{stats.completedLessons} / {stats.totalLessons} clases</span>
          </div>
          <ProgressBar value={stats.percentComplete} />
        </Panel>
        <Panel title="Accesos rápidos">
          <div className="grid grid-cols-2 gap-3">
            <LinkButton href="/curso">Curso</LinkButton>
            <LinkButton href="/proyectos">Nuevo proyecto</LinkButton>
            <LinkButton href="/inspiracion">Inspiración</LinkButton>
            <LinkButton href="/perfil">Perfil</LinkButton>
          </div>
        </Panel>
      </div>
      <Panel title="Últimas actividades">
        <ActivityList activities={state.activities} />
      </Panel>
      <VisualLibraryPanel />
    </div>
  );
}

function CourseView({ progress, moduleSlug }: { progress: Record<string, LessonProgress>; moduleSlug?: string }) {
  const modules = moduleSlug ? [getModuleBySlug(moduleSlug)] : COURSE_MODULES;
  const typedModules = modules as CourseModule[];
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Header title="Curso" subtitle="15 módulos y 70 clases para avanzar con una rutina personal." />
        {!moduleSlug ? (
          <div className="grid grid-cols-2 rounded-lg border border-stone-200 bg-[#fffaf3]/95 p-1 text-sm font-semibold shadow-sm backdrop-blur">
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-md px-4 py-2 ${viewMode === "cards" ? "bg-teal-700 text-white" : "text-stone-600 hover:bg-[#f3eadf]"}`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-md px-4 py-2 ${viewMode === "list" ? "bg-teal-700 text-white" : "text-stone-600 hover:bg-[#f3eadf]"}`}
            >
              Lista
            </button>
          </div>
        ) : null}
      </div>
      {moduleSlug ? typedModules.map((courseModule) => <ModuleStudyGuide key={`${courseModule.id}-study`} courseModule={courseModule} />) : null}
      {!moduleSlug && viewMode === "cards" ? (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-stone-950">Módulos</h3>
            <span className="text-sm text-stone-500">{typedModules.length} módulos</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {typedModules.map((courseModule) => {
              const moduleStats = calculateProgressStats(courseModule.lessons, progress) as ProgressStats;
              return <ModuleCard key={courseModule.id} courseModule={courseModule} moduleStats={moduleStats} />;
            })}
          </div>
        </div>
      ) : null}
      {moduleSlug || viewMode === "list" ? typedModules.map((courseModule) => {
        const moduleStats = calculateProgressStats(courseModule.lessons, progress) as ProgressStats;
        return (
          <Panel key={courseModule.id} title={`${courseModule.order}. ${courseModule.title}`} action={<span className="text-sm text-stone-500">{moduleStats.completedLessons}/{courseModule.lessons.length}</span>}>
            <div className="grid gap-4 md:grid-cols-[180px_1fr]">
              <VisualImage visual={courseModule.visual} className="h-36" />
              <div>
                <p className="mb-4 text-stone-700">{courseModule.description}</p>
                <p className="rounded-md bg-[#f3eadf] p-3 text-sm text-stone-600">
                  En este módulo conviene guardar imágenes donde puedas analizar decisiones reales: distribución, materiales, luz, proporción, color o vegetación según el tema.
                </p>
                <VideoCard video={courseModule.video} compact />
              </div>
            </div>
            <ProgressBar value={moduleStats.percentComplete} />
            <div className="mt-4 grid gap-2">
              {courseModule.lessons.map((lesson) => (
                <Link key={lesson.id} href={`/curso/${courseModule.slug}/${lesson.slug}`} className="flex items-center justify-between rounded-md border border-stone-200 bg-[#fffdf8] px-3 py-3 text-sm hover:border-teal-300">
                  <span>{lesson.order}. {lesson.title}</span>
                  <StatusBadge status={progress[lesson.id]?.status ?? "not_started"} />
                </Link>
              ))}
            </div>
          </Panel>
        );
      }) : null}
      {moduleSlug ? typedModules.map((courseModule) => <ModuleAssessmentPanel key={`${courseModule.id}-assessment`} assessment={courseModule.assessment} />) : null}
    </div>
  );
}

function ModuleStudyGuide({ courseModule }: { courseModule: CourseModule }) {
  const content = courseModule.studyContent;

  return (
    <Panel
      title={`Contenido profesional: ${courseModule.title}`}
      action={<PrintButton label="Imprimir modulo" />}
    >
      <article className="print-content">
        <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
          <div>
            <p className="text-base leading-7 text-stone-700">{content.summary}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <StudyList title="Objetivos de aprendizaje" items={content.learningGoals} />
              <StudyList title="Conceptos clave" items={content.keyConcepts} />
            </div>
          </div>
          <div className="rounded-lg border border-stone-200 bg-[#f3eadf] p-3">
            <VisualImage visual={courseModule.visual} className="h-40" />
            <p className="mt-3 text-sm leading-6 text-stone-700">{courseModule.visual.caption}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <StudyList title="Metodo de trabajo" items={content.workflow} ordered />
          <StudyList title="Errores frecuentes" items={content.mistakes} />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-teal-100 bg-teal-50/80 p-4 text-teal-950">
            <h3 className="font-semibold">Practica guiada</h3>
            <p className="mt-2 text-sm leading-6">{content.practice}</p>
          </div>
          <div className="rounded-lg border border-amber-100 bg-amber-50/80 p-4 text-amber-950">
            <h3 className="font-semibold">Entrega recomendada</h3>
            <p className="mt-2 text-sm leading-6">{content.deliverable}</p>
          </div>
        </div>
      </article>
    </Panel>
  );
}

function StudyList({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <div className="rounded-lg border border-stone-200 bg-[#fffdf8] p-4">
      <h3 className="font-semibold text-stone-950">{title}</h3>
      <ListTag className={`${ordered ? "list-decimal" : "list-disc"} mt-3 space-y-2 pl-5 text-sm leading-6 text-stone-700`}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ListTag>
    </div>
  );
}

function ModuleAssessmentPanel({ assessment }: { assessment: ModuleAssessment }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <Panel title="Autoevaluacion del modulo">
      <div className="grid gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-stone-600">Responde una pregunta por cada tema del modulo para reforzar conceptos antes de avanzar.</p>
          <span className="rounded-full bg-[#f3eadf] px-3 py-1 text-sm font-semibold text-stone-700">{answeredCount}/{assessment.questions.length} respondidas</span>
        </div>
        {assessment.questions.map((question, questionIndex) => {
          const selectedIndex = selectedAnswers[questionIndex];
          const answered = selectedIndex !== undefined;
          const isCorrect = selectedIndex === question.correctIndex;

          return (
            <div key={question.question} className="rounded-lg border border-stone-200 bg-[#fffdf8] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Pregunta {questionIndex + 1}</p>
              <p className="mt-2 text-base font-semibold text-stone-900">{question.question}</p>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const selected = selectedIndex === optionIndex;
                  const correct = answered && optionIndex === question.correctIndex;
                  const wrong = answered && selected && !correct;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                      className={`no-print rounded-md border px-4 py-3 text-left text-sm font-medium transition ${
                        correct
                          ? "border-teal-300 bg-teal-50 text-teal-950"
                          : wrong
                            ? "border-red-200 bg-red-50 text-red-950"
                            : selected
                              ? "border-stone-400 bg-[#f3eadf] text-stone-950"
                              : "border-stone-200 bg-white text-stone-700 hover:border-teal-200"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <div className={`mt-3 rounded-lg border p-4 text-sm leading-6 ${isCorrect ? "border-teal-200 bg-teal-50 text-teal-950" : "border-amber-200 bg-amber-50 text-amber-950"}`}>
                  <p className="font-semibold">{isCorrect ? "Respuesta correcta" : "Revisa la idea clave"}</p>
                  <p className="mt-1">{question.feedback}</p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-stone-600">Selecciona una opcion para comprobar si comprendiste este tema.</p>
              )}
            </div>
          );
        })}
        <div className="hidden print:block rounded-lg border border-stone-200 p-4 text-sm">
          <p className="font-semibold">Preguntas de autoevaluacion</p>
          {assessment.questions.map((question, questionIndex) => (
            <div key={question.question} className="mt-4">
              <p><strong>Pregunta {questionIndex + 1}:</strong> {question.question}</p>
              <ul className="mt-2 list-disc pl-5">
                {question.options.map((option) => <li key={option}>{option}</li>)}
              </ul>
              <p className="mt-2"><strong>Respuesta sugerida:</strong> {question.options[question.correctIndex]}</p>
              <p className="mt-1">{question.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function LessonView({ moduleSlug, lessonSlug, progress, markLesson }: { moduleSlug: string; lessonSlug: string; progress: Record<string, LessonProgress>; markLesson: (lessonId: string, status: LessonStatus, details?: Partial<LessonProgress>) => void }) {
  const lesson = getLessonBySlugs(moduleSlug, lessonSlug);
  const typedLesson = lesson as Lesson;
  const courseModule = getModuleBySlug(moduleSlug) as CourseModule;
  const [reflection, setReflection] = useState(progress[typedLesson.id]?.reflection ?? "");
  const [quizAnswers, setQuizAnswers] = useState(progress[typedLesson.id]?.quizAnswers ?? "");

  return (
    <div className="grid gap-5">
      <Link href={`/curso/${moduleSlug}`} className="text-sm font-medium text-teal-800">Volver al módulo</Link>
      <Panel title={typedLesson.title} action={<StatusBadge status={progress[typedLesson.id]?.status ?? "not_started"} />}>
        <p className="text-sm font-medium text-teal-800">{typedLesson.moduleTitle}</p>
        <VisualImage visual={courseModule.visual} className="mt-4 h-56" />
        <SectionBlock title="Objetivo" text={typedLesson.objective} />
        <VideoPlayer video={courseModule.video} />
        <SectionBlock title="Teoría" text={typedLesson.theory} />
        <SectionBlock title="Qué imagen de referencia guardar" text={typedLesson.referenceBrief} />
        <p className="mt-2 rounded-md border border-teal-100 bg-teal-50 p-3 text-sm leading-6 text-teal-950">
          La imagen no tiene que ser perfecta. Debe servirte para estudiar una decisión: por ejemplo una sala para analizar distribución, un comedor para color e iluminación, un jardín para recorridos y plantas, o un detalle de materiales para textura.
        </p>
        <SectionBlock title="Caso práctico" text={typedLesson.practicalCase} />
        <SectionBlock title="Actividad" text={typedLesson.activity} />
        <div className="mt-5">
          <h3 className="font-semibold">Cuestionario</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
            {typedLesson.quiz.map((question) => <li key={question}>{question}</li>)}
          </ul>
          <textarea value={quizAnswers} onChange={(event) => setQuizAnswers(event.target.value)} className="mt-3 min-h-24 w-full rounded-md border border-stone-300 bg-white p-3" placeholder="Tus respuestas" />
        </div>
        <div className="mt-5">
          <h3 className="font-semibold">Reflexión</h3>
          <p className="mt-1 text-sm text-stone-600">{typedLesson.reflectionPrompt}</p>
          <textarea value={reflection} onChange={(event) => setReflection(event.target.value)} className="mt-3 min-h-28 w-full rounded-md border border-stone-300 bg-white p-3" placeholder="Escribe tu reflexión personal" />
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button onClick={() => markLesson(typedLesson.id, "in_progress", { reflection, quizAnswers })}>Guardar avance</Button>
          <Button onClick={() => markLesson(typedLesson.id, "completed", { reflection, quizAnswers })} strong>Marcar como completada</Button>
        </div>
      </Panel>
    </div>
  );
}

function ProjectsView({ projects, createProject, projectId }: { projects: Project[]; createProject: (formData: FormData) => Promise<void>; projectId?: string }) {
  const selected = projects.find((project) => project.id === projectId);
  return (
    <div className="grid gap-5">
      <Header title="Proyectos" subtitle="Cuaderno personal para guardar fotos, notas y seguimiento." />
      <FormPanel title="Nuevo proyecto" action={createProject}>
        <Input name="title" placeholder="Nombre del proyecto" required />
        <Input name="spaceType" placeholder="Tipo de espacio" />
        <select name="status" className="rounded-md border border-stone-300 bg-white p-3">
          <option value="idea">Idea</option>
          <option value="in_progress">En progreso</option>
          <option value="finished">Terminado</option>
          <option value="archived">Archivado</option>
        </select>
        <textarea name="notes" placeholder="Notas" className="min-h-24 rounded-md border border-stone-300 bg-white p-3" />
        <input name="image" type="file" accept="image/*" className="rounded-md border border-stone-300 bg-white p-3" />
        <Button strong type="submit">Guardar proyecto</Button>
      </FormPanel>
      {selected ? <ProjectDetail project={selected} /> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}

function InspirationView({ items, createInspiration, toggleFavorite }: { items: InspirationItem[]; createInspiration: (formData: FormData) => Promise<void>; toggleFavorite: (id: string) => void }) {
  const categories = ["Interiores", "Jardines", "Color", "Materiales", "Iluminación"];
  return (
    <div className="grid gap-5">
      <Header title="Inspiración" subtitle="Galería visual privada con categorías y favoritos." />
      <FormPanel title="Guardar referencia" action={createInspiration}>
        <Input name="title" placeholder="Título" required />
        <select name="category" className="rounded-md border border-stone-300 bg-white p-3">
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
        <textarea name="notes" placeholder="Nota breve" className="min-h-20 rounded-md border border-stone-300 bg-white p-3" />
        <input name="image" type="file" accept="image/*" className="rounded-md border border-stone-300 bg-white p-3" />
        <Button strong type="submit">Guardar inspiración</Button>
      </FormPanel>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => <span key={category} className="rounded-full bg-[#fffaf3]/95 px-3 py-2 text-sm text-stone-700 ring-1 ring-stone-200 backdrop-blur">{category}</span>)}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item) => <InspirationCard key={item.id} item={item} toggleFavorite={toggleFavorite} />)}
      </div>
    </div>
  );
}

function ProfileView({ stats, state }: { stats: ProgressStats; state: AppState }) {
  const activeProjects = state.projects.filter((project) => project.status === "in_progress").length;
  const favorites = state.inspiration.filter((item) => item.isFavorite).length;
  const bestModule = courseModules.map((courseModule) => ({
    title: courseModule.title,
    completed: courseModule.lessons.filter((lesson) => state.progress[lesson.id]?.status === "completed").length,
  })).sort((a, b) => b.completed - a.completed)[0];

  return (
    <div className="grid gap-5">
      <Header title="Perfil" subtitle="Estadísticas personales de aprendizaje y práctica." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Progreso total" value={`${stats.percentComplete}%`} />
        <Metric label="Clases completadas" value={stats.completedLessons} />
        <Metric label="Proyectos activos" value={activeProjects} />
        <Metric label="Favoritos" value={favorites} />
      </div>
      <Panel title="Módulo más avanzado">
        <p className="text-2xl font-semibold">{bestModule?.title ?? "Sin avance"}</p>
        <p className="mt-1 text-stone-600">{bestModule?.completed ?? 0} clases completadas</p>
      </Panel>
    </div>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header>
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
      <p className="mt-2 max-w-2xl text-stone-600">{subtitle}</p>
    </header>
  );
}

function HeroPanel({ stats, continueLesson }: { stats: ProgressStats; continueLesson: Lesson }) {
  return (
    <section className="overflow-hidden rounded-lg border border-stone-200 bg-[#fffaf3]/95 shadow-sm backdrop-blur">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Estudio visual diario</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-stone-950 sm:text-4xl">
            Aprende diseño mirando espacios, tomando notas y aplicando decisiones reales.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-stone-600">
            El contenido teórico aparece dentro de cada clase. Las imágenes funcionan como material de análisis: no son decoración, son referencias para entrenar el ojo.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-md">
            <MetricMini label="Clases" value={`${stats.completedLessons}/${stats.totalLessons}`} />
            <MetricMini label="Siguiente" value={continueLesson.moduleTitle} />
          </div>
        </div>
        <div className="grid min-h-80 grid-cols-2 gap-2 bg-[#ede4d8]/80 p-2">
          {visualLibrary.map((visual) => (
            <VisualImage key={visual.src} visual={visual} className="h-full min-h-36" />
          ))}
        </div>
      </div>
    </section>
  );
}

function VisualLibraryPanel() {
  return (
    <Panel title="Biblioteca visual inicial">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visualLibrary.map((visual) => (
          <div key={visual.src} className="overflow-hidden rounded-lg border border-stone-200 bg-[#fffdf8]">
            <VisualImage visual={visual} className="h-36" />
            <p className="p-3 text-sm leading-6 text-stone-700">{visual.caption}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ModuleCard({ courseModule, moduleStats }: { courseModule: CourseModule; moduleStats: ProgressStats }) {
  return (
    <Link
      href={`/curso/${courseModule.slug}`}
      className="group overflow-hidden rounded-lg border border-stone-200 bg-[#fffaf3]/95 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 overflow-hidden bg-stone-200">
        <VisualImage visual={courseModule.visual} className="h-full rounded-none transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 rounded-md bg-black px-2.5 py-1.5 text-xs font-semibold text-white shadow">
          {courseModule.lessons.length} clases
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-stone-800 shadow">
          Módulo {courseModule.order}
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-100">{courseModule.video.duration} · video en español</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold leading-tight text-stone-950">{courseModule.title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">{courseModule.description}</p>
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold text-stone-700">{moduleStats.percentComplete}% completado</span>
            <span className="text-stone-500">{moduleStats.completedLessons}/{moduleStats.totalLessons}</span>
          </div>
          <ProgressBar value={moduleStats.percentComplete} compact />
        </div>
        <div className="mt-4 rounded-md bg-[#f3eadf] p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Video recomendado</p>
          <p className="mt-1 text-sm font-medium leading-snug text-stone-900">{courseModule.video.title}</p>
        </div>
      </div>
    </Link>
  );
}

function VideoCard({ video, compact = false }: { video: StudyVideo; compact?: boolean }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noreferrer"
      className={`mt-3 block rounded-lg border border-teal-100 bg-teal-50 p-3 text-teal-950 transition hover:border-teal-300 hover:bg-teal-100 ${compact ? "text-sm" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Video recomendado</p>
          <p className="mt-1 font-semibold leading-snug">{video.title}</p>
          <p className="mt-1 text-xs text-teal-800">{video.note}</p>
        </div>
        <span className="shrink-0 rounded-full bg-white px-2 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">{video.duration}</span>
      </div>
    </a>
  );
}

function VideoPlayer({ video }: { video: StudyVideo }) {
  return (
    <section className="mt-5 overflow-hidden rounded-lg border border-stone-200 bg-stone-950 text-white">
      <div className="aspect-video bg-black">
        <iframe
          className="h-full w-full"
          src={video.embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-200">
          <span>Video recomendado del módulo</span>
          <span className="rounded-full bg-white/10 px-2 py-1">{video.duration}</span>
        </div>
        <h3 className="mt-2 text-lg font-semibold">{video.title}</h3>
        <p className="mt-2 text-sm leading-6 text-stone-300">{video.note}</p>
        <a href={video.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-md bg-white px-3 py-2 text-sm font-semibold text-stone-950 hover:bg-stone-200">
          Abrir en YouTube
        </a>
      </div>
    </section>
  );
}

function VisualImage({ visual, className = "h-40" }: { visual: VisualReference; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-lg bg-[#ede4d8] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={visual.src} alt={visual.alt} className="h-full w-full object-cover" />
    </figure>
  );
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-stone-200 bg-[#fffaf3]/95 p-4 shadow-sm backdrop-blur sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-stone-950">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function FormPanel({ title, action, children }: { title: string; action: (formData: FormData) => Promise<void>; children: React.ReactNode }) {
  return (
    <Panel title={title}>
      <form action={action} className="grid gap-3">
        {children}
      </form>
    </Panel>
  );
}

function SectionBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-5">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-1 space-y-3 leading-7 text-stone-700">
        {text.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="rounded-md border border-stone-300 bg-[#fffdf8] p-3" />;
}

function Button({ strong, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { strong?: boolean }) {
  return <button {...props} className={`rounded-md px-4 py-3 text-sm font-semibold ${strong ? "bg-teal-700 text-white hover:bg-teal-800" : "bg-[#f3eadf] text-stone-900 hover:bg-[#eadccd]"} ${className}`} />;
}

function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print rounded-md bg-stone-900 px-3 py-2 text-sm font-semibold text-white hover:bg-stone-700"
    >
      {label}
    </button>
  );
}

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="rounded-md bg-teal-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-teal-800">{children}</Link>;
}

function ProgressBar({ value, compact = false }: { value: number; compact?: boolean }) {
  return <div className={`${compact ? "mt-0 h-2" : "mt-3 h-3"} overflow-hidden rounded-full bg-stone-200`}><div className="h-full rounded-full bg-teal-700" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

function StatusBadge({ status }: { status: LessonStatus }) {
  const label = status === "completed" ? "Completada" : status === "in_progress" ? "En progreso" : "Pendiente";
  const cls = status === "completed" ? "bg-teal-100 text-teal-800" : status === "in_progress" ? "bg-amber-100 text-amber-800" : "bg-stone-100 text-stone-600";
  return <span className={`rounded-full px-2 py-1 text-xs font-medium ${cls}`}>{label}</span>;
}

function ActivityList({ activities }: { activities: Activity[] }) {
  if (activities.length === 0) {
    return <p className="text-stone-600">Tus avances aparecerán acá cuando completes clases, proyectos o referencias.</p>;
  }
  return (
    <ul className="grid gap-2">
      {activities.map((activity) => <li key={activity.id} className="rounded-md bg-[#f3eadf] px-3 py-2 text-sm text-stone-700">{activity.label}</li>)}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/proyectos/${project.id}`} className="overflow-hidden rounded-lg border border-stone-200 bg-[#fffaf3]/95 shadow-sm backdrop-blur">
      <ImageSlot src={project.image} label={project.spaceType} />
      <div className="p-4">
        <h3 className="font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-stone-600">{project.status.replace("_", " ")}</p>
      </div>
    </Link>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <Panel title={project.title} action={<span className="rounded-full bg-teal-50 px-3 py-1 text-sm text-teal-800">{project.status.replace("_", " ")}</span>}>
      <ImageSlot src={project.image} label={project.spaceType} large />
      <p className="mt-4 text-sm font-medium text-stone-500">{project.spaceType}</p>
      <p className="mt-2 whitespace-pre-wrap text-stone-700">{project.notes || "Sin notas todavía."}</p>
    </Panel>
  );
}

function InspirationCard({ item, toggleFavorite }: { item: InspirationItem; toggleFavorite: (id: string) => void }) {
  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-[#fffaf3]/95 shadow-sm backdrop-blur">
      <ImageSlot src={item.image} label={item.category} />
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold">{item.title}</h3>
          <button onClick={() => toggleFavorite(item.id)} className={`rounded-full px-2 py-1 text-xs font-semibold ${item.isFavorite ? "bg-amber-100 text-amber-800" : "bg-stone-100 text-stone-600"}`}>{item.isFavorite ? "Fav" : "+"}</button>
        </div>
        <p className="mt-1 text-xs text-stone-500">{item.category}</p>
        <p className="mt-2 text-sm text-stone-700">{item.notes}</p>
      </div>
    </article>
  );
}

function ImageSlot({ src, label, large = false }: { src?: string; label: string; large?: boolean }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={label} className={`${large ? "h-72" : "h-36"} w-full object-cover`} />;
  }
  return <div className={`${large ? "h-72" : "h-36"} grid place-items-center bg-gradient-to-br from-stone-100 via-teal-50 to-amber-50 px-4 text-center text-sm text-stone-500`}>{label}</div>;
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-stone-200 bg-[#fffaf3]/95 p-4 shadow-sm backdrop-blur">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}

function MetricMini({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-md bg-[#f3eadf] p-3">
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-1 text-sm font-semibold leading-snug text-stone-950">{value}</p>
    </div>
  );
}

function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => registration.unregister());
      });
      return;
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);
  return null;
}
