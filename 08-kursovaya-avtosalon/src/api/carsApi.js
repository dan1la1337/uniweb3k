// Запрос списка автомобилей. Данные лежат в файле public/api/cars.json.
export async function getCars() {
  const response = await fetch('/api/cars.json')

  // fetch не считает ответ 404 или 500 ошибкой, поэтому проверяем статус сами
  if (!response.ok) {
    throw new Error(`Сервер ответил с ошибкой ${response.status}`)
  }

  return response.json()
}
