<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "../store/userStore";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const isEditMode = ref(false);
const formData = ref({
	name: "",
	email: "",
	role: "User" as "Admin" | "User",
	status: "Active" as "Active" | "Inactive",
});

onMounted(() => {
	if (route.params.id && route.path.includes("/edit")) {
		isEditMode.value = true;
		const userId = route.params.id as string;
		const user = userStore.getUserById(userId);
		if (user) {
			formData.value = {
				name: user.name,
				email: user.email,
				role: user.role,
				status: user.status,
			};
		}
	}
});

const handleSubmit = () => {
	if (isEditMode.value && route.params.id) {
		userStore.updateUser(route.params.id as string, formData.value);
	} else {
		userStore.addUser(formData.value);
	}
	router.push("/");
};
</script>

<template>
	<div class="p-6">
		<h1 class="text-2xl font-bold mb-4">{{ isEditMode ? "Edit User" : "Create User" }}</h1>
		<div class="border border-gray-300 bg-white">
			<form @submit.prevent="handleSubmit" class="p-6">
				<div class="mb-4">
					<label class="block mb-2 font-medium">Name</label>
					<input
						v-model="formData.name"
						type="text"
						required
						class="w-full px-4 py-2 border border-gray-300 rounded"
					/>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium">Email</label>
					<input
						v-model="formData.email"
						type="email"
						required
						class="w-full px-4 py-2 border border-gray-300 rounded"
					/>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium">Role</label>
					<select
						v-model="formData.role"
						class="w-full px-4 py-2 border border-gray-300 rounded"
					>
						<option value="User">User</option>
						<option value="Admin">Admin</option>
					</select>
				</div>
				<div class="mb-4">
					<label class="block mb-2 font-medium">Status</label>
					<select
						v-model="formData.status"
						class="w-full px-4 py-2 border border-gray-300 rounded"
					>
						<option value="Active">Active</option>
						<option value="Inactive">Inactive</option>
					</select>
				</div>
				<div class="flex gap-2">
					<button
						type="submit"
						class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
					>
						{{ isEditMode ? "Update" : "Create" }}
					</button>
					<button
						type="button"
						@click="router.push('/')"
						class="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
					>
						Cancel
					</button>
				</div>
			</form>
		</div>
	</div>
</template>