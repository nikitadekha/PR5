export const getData = async function (url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Помилка за адресою ${url}, статус помилки ${response.status}`);
  }

  return await response.json();
};