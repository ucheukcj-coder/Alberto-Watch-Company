export default async function readApiJson(response, unavailableMessage) {
  try {
    return await response.json();
  } catch {
    throw new Error(unavailableMessage);
  }
}
