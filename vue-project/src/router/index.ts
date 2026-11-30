import { createRouter, createWebHistory } from 'vue-router'


import HomeView from "../views/HomeView.vue"
import PostsView from "../views/PostsView.vue"
import FavouritesView from "../views/FavouritesView.vue"
import ContactView from "../views/ContactView.vue"

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomeView
        },
        {
            path: "/favourites",
            name: "favourites",
            component: FavouritesView
        },
        {
            path: "/posts",
            name: "posts",
            component: PostsView
        },
        {
            path: "/contact",
            name: "contact",
            component: ContactView
        }
    ]
})


export default router