export function debounce<T extends (...args: never[]) => unknown>(
  callback: T,
  delay = 300
) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>): Promise<Awaited<ReturnType<T>>> => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    return new Promise((resolve, reject) => {
      timeoutId = setTimeout(async () => {
        try {
          const result = await callback(...args);
          resolve(result as Awaited<ReturnType<T>>);
        } catch (error) {
          reject(error);
        }
      }, delay);
    });
  };
}

/**
 * Скачивает изображение с именем src и возвращает промис, который
 * разрешается с объектом { src: string; status: boolean }.
 * Если изображение не найдено, то возвращается объект с
 * src равным placeholder и status равным false.
 *
 * @param {string | null} src адрес изображения
 * @param {string} placeholder адрес placeholder, который будет
 * возвращен в случае, если изображение не найдено
 *
 * @returns {Promise<{ src: string; status: boolean }>}
 */
export async function preloadImage(
  src: string | null,
  placeholder: string
): Promise<{ src: string; status: boolean }> {
  return new Promise((resolve) => {
    const img = new Image();

    img.onload = () => {
      resolve({ src: src || "", status: true });
    };

    img.onerror = () => {
      console.warn(`Изображение не найдено: ${src}`);
      resolve({ src: placeholder, status: false });
    };

    img.src = src || "";
  });
}

/**
 * Скачивает текстовый файл с именем filename и содержимым content
 *
 * @param {string} filename имя файла
 * @param {string} content содержимое файла
 *
 * @returns {Promise<void>} промис, который разрешается после завершения скачивания
 */
export async function downloadTextFile(
  filename: string,
  content: string
): Promise<void> {
  try {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename.endsWith(".txt") ? filename : `${filename}.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Даем время для скачивания перед освобождением памяти
    await new Promise((resolve) => setTimeout(resolve, 100));
    URL.revokeObjectURL(url);

    console.log(`Файл "${filename}" успешно загружен`);
  } catch (error) {
    console.error("Ошибка при скачивании:", error);
    throw error;
  }
}

/**
 * Вычисляет размер файла в байтах, соответствующего переданному тексту
 * @param {string} text текст, размер которого нужно вычислить
 * @returns {number} размер файла в байтах
 */
export function calculateFileSize(text: string): number {
  const blob = new Blob([text], { type: "text/plain" });
  return blob.size;
}

/**
 * Форматирует размер файла в строку
 * @param {number} bytes размер файла в байтах
 * @returns {string} строка с размером файла в виде "X Y"
 * где X - количество единиц Y (байт, КБ, МБ, ГБ)
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 байт";

  const sizes = ["байт", "КБ", "МБ", "ГБ"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));

  if (i === 0) return `${bytes} ${sizes[i]}`;

  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
}
