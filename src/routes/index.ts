import { createRouter, createWebHistory } from "vue-router";
import UserDetails from "../components/UserDetails.vue";
import UserForm from "../components/UserForm.vue";
import UserList from "../components/UserList.vue";

const routes = [
	{ path: "/", component: UserList },
	{ path: "/create", component: UserForm },
	{ path: "/:id", component: UserDetails },
	{ path: "/:id/edit", component: UserForm },
];

export const router = createRouter({
	history: createWebHistory(),
	routes,
});
