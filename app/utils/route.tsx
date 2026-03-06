export function isRouteActive(currentPath: string, itemHref: string) {
  // Exact match
  if (currentPath === itemHref) return true;

  // Prevent /admin matching everything
  if (itemHref === "/admin") return false;

  // Match nested routes strictly
  return currentPath.startsWith(itemHref + "/");
}
