import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "aprenda-programar:completed-lessons";

export const useLessons = () => {
  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>(
    STORAGE_KEY,
    [],
  );

  const toggleLesson = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter((id) => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const clearProgress = () => {
    setCompletedLessons([]);
  };

  return {
    completedLessons,
    toggleLesson,
    clearProgress,
  };
};
