export const UserRoles = {
  EMPLOYEE: "EMPLOYEE",
  MANAGER: "MANAGER",
  HR_ADMIN: "HR_ADMIN",
};

export function hasRole(user, allowedRoles) {
  if (!user) return false;
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.includes(user.role);
}

export function requireRole(user, allowedRoles) {
  if (!hasRole(user, allowedRoles)) {
    const rolesText = Array.isArray(allowedRoles) ? allowedRoles.join(", ") : String(allowedRoles);
    const error = new Error(`Forbidden. Requires role: ${rolesText}`);
    error.status = 403;
    throw error;
  }
}

export function canLaunchCycle(user) {
  return hasRole(user, [UserRoles.HR_ADMIN]);
}

export function canManageCycle(user) {
  return hasRole(user, [UserRoles.HR_ADMIN]);
}

export function canRequestFeedback(user) {
  return hasRole(user, [UserRoles.EMPLOYEE, UserRoles.MANAGER, UserRoles.HR_ADMIN]);
}

export function canRespondToRequest(user) {
  return hasRole(user, [UserRoles.EMPLOYEE, UserRoles.MANAGER, UserRoles.HR_ADMIN]);
}

export function asApiHandler(handler, allowedRoles) {
  return async (...args) => {
    const req = args[0];
    const user = req?.user || req?.authUser || req?.currentUser;
    requireRole(user, allowedRoles);
    return handler(...args);
  };
}

