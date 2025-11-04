import { defineStore } from "pinia";
import type { User } from "../types/user";

export const useUserStore = defineStore("user", {
	state: () => ({
		users: [] as User[],
	}),
	getters: {
		getUserById: (state) => (id: string) => {
			return state.users.find((user) => user.id === id);
		},
	},
	actions: {
		addUser(user: Omit<User, "id" | "createdAt">) {
			const newUser: User = {
				...user,
				id: Date.now().toString(),
				createdAt: new Date(),
			};
			this.users.push(newUser);
		},
		updateUser(id: string, userData: Partial<Omit<User, "id" | "createdAt">>) {
			const index = this.users.findIndex((user) => user.id === id);
			if (index === -1) return;
			const existingUser = this.users[index];
			if (existingUser) {
				this.users[index] = {
					...existingUser,
					...userData,
				};
			}
		},
	},
});
