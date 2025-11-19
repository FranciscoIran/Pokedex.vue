export class Post {
    constructor(id, userId, title, body) {
        this.id = id
        this.userId = userId
        this.title = title
        this.body = body
    }
    static fromDTO(dto) {
        return new Post (
            dto.id,
            dto.userId,
            dto.title,
            dto.body
        )
    }
}
