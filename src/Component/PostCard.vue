<template>
    <div>
        <h3>{{ post.id }}</h3>
        <p>{{ post.userId }}</p>
        <p>{{ post.title }}</p>
        <p>{{ post.body }}</p>
    </div>
</template>

<script>
    export default {
        name: 'PostCard',
        props: {
            post : {
                type: Object,
                required: true,
            }
        }
    }
</script>