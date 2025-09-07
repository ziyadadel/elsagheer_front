// composables/useSecurityRoles.js
import { ref, onMounted } from 'vue';
import { useUserStore } from '~/stores/user'; // Adjust the path as necessary

export const useSecurityRoles = () => {
    const securityLevelRoles = ref([]);
    const userStore = useUserStore(); // Assuming you have a Pinia store for the user

    const fetchRoleName = async () => {
        try {
            // Assuming user data is already fetched and available in userStore
            securityLevelRoles.value = userStore.user.securityLevelRoles;
        } catch (error) {
            console.error("Failed to fetch role names", error);
        }
    };

    const hasActiveRole = (roleNames) => {
        if (!Array.isArray(roleNames)) {
            console.error("roleNames should be an array");
            return false;
        }
        return roleNames.some(roleName =>
            securityLevelRoles.value.some(role => role.roleName === roleName && role.isActive)
        );
    };

    onMounted(() => {
        fetchRoleName();
    });

    return {
        securityLevelRoles,
        hasActiveRole,
        fetchRoleName, // Expose fetchRoleName to be used outside
    };
};
