<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "../store/userStore";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const userId = computed(() => route.params.id as string);
const user = computed(() => userStore.getUserById(userId.value));
</script>

<template>
	<div class="p-6">
		<h1 class="text-2xl font-bold mb-4">User Details</h1>
		<div v-if="user" class="border border-gray-300 bg-white">
			<div class="p-6">
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">ID</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">{{ user.id }}</div>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">Name</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">{{ user.name }}</div>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">Email</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">{{ user.email }}</div>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">Role</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">{{ user.role }}</div>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">Status</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">
						<span :class="user.status === 'Active' ? 'text-green-600' : 'text-red-600'">
							{{ user.status }}
						</span>
					</div>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium text-gray-600">Created At</label>
					<div class="px-4 py-2 border border-gray-300 rounded bg-gray-50">
						{{ new Date(user.createdAt).toLocaleDateString() }}
					</div>
				</div>
				<div class="flex gap-2">
					<button
						@click="router.push(`/${user.id}/edit`)"
						class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
					>
						Edit
					</button>
					<button
						@click="router.push('/')"
						class="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
					>
						Back to List
					</button>
				</div>
			</div>
		</div>
		<div v-else class="border border-gray-300 bg-white p-6">
			<p class="text-gray-500 mb-4">User not found</p>
			<button
				@click="router.push('/')"
				class="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
			>
				Back to List
			</button>
		</div>
	</div>
</template>