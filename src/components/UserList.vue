<script setup lang="ts">
import { useUserStore } from "../store/userStore";

const userStore = useUserStore();
const users = userStore.users;
</script>

<template>
    <div class="p-6">
        <h1 class="text-2xl font-bold mb-4">Users</h1>
        <div class="overflow-x-auto">
            <table class="min-w-full border border-gray-300">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-4 py-2 text-left border-b">ID</th>
                        <th class="px-4 py-2 text-left border-b">Name</th>
                        <th class="px-4 py-2 text-left border-b">Email</th>
                        <th class="px-4 py-2 text-left border-b">Role</th>
                        <th class="px-4 py-2 text-left border-b">Status</th>
                        <th class="px-4 py-2 text-left border-b">Created At</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
                        <td class="px-4 py-2 border-b">{{ user.id }}</td>
                        <td class="px-4 py-2 border-b">{{ user.name }}</td>
                        <td class="px-4 py-2 border-b">{{ user.email }}</td>
                        <td class="px-4 py-2 border-b">{{ user.role }}</td>
                        <td class="px-4 py-2 border-b">
                            <span :class="user.status === 'Active' ? 'text-green-600' : 'text-red-600'">
                                {{ user.status }}
                            </span>
                        </td>
                        <td class="px-4 py-2 border-b">{{ new Date(user.createdAt).toLocaleDateString() }}</td>
                    </tr>
                    <tr v-if="users.length === 0">
                        <td colspan="6" class="px-4 py-8 text-center text-gray-500">No users found</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>