import { reactive } from "vue"

export const postsStore = reactive({
    posts: [
        {
            id: 1,
            title: "Mitt första inlägg",
            text: "Hej från Vue",
            favourite: false,
        },
        {
            id: 2,
            title: "Mitt andra inlägg",
            text: "Hej från Angular",
            favourite: false,
        },
        {
            id: 3,
            title: "Mitt tredje inlägg",
            text: "Hej från React",
            favourite: false,
        },
        {
            id: 4,
            title: "Mitt fjärde inlägg",
            text: "Hej från NodeJS",
            favourite: false,
        }
    ],

    addPost(title: string, text: string) {
        this.posts.push({
            id: Date.now(),
            title,
            text,
            favourite: false
        })
    },

    toggleFavourite(id: number) {
        const post = this.posts.find(post => post.id === id) 

        if(post) {
            post.favourite = !post.favourite
        }
    }
})