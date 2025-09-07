import { useSecurityRoles } from '~/composables/useSecurityRoles';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { fetchRoleName } = useSecurityRoles();

  try {
    await fetchRoleName();
  } catch (error) {
    console.error('Failed to fetch roles:', error);
    // Handle error, for example redirect to an error page or show a notification
    return navigateTo('/error'); // or use `return navigateTo('/login')` if authentication fails
  }
});
