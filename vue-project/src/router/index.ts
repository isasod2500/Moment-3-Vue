import { createRouter, createWebHistory } from 'vue-router'


import HomeView from "../views/HomeView.vue"
import WonderView from "../views/WonderView.vue"
import AboutView from "../views/AboutView.vue"


const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomeView
        },
        {
            path: "/about",
            name: "about",
            component: AboutView
        },
        {
            path: "/wonder/:id",
            name: "wonder",
            component: WonderView
        },

    ]
})


export default router