// plugins/security-roles.client.js
import { useSecurityRoles } from '@/composables/useSecurityRoles';

export default defineNuxtPlugin(async (nuxtApp) => {
    const { fetchRoleName } = useSecurityRoles();

    // Ensure roles are fetched before the page load
    await fetchRoleName();

    // Optionally hook into the page finish event if needed
    nuxtApp.hook('page:finish', async () => {
        await fetchRoleName();
    });
});
