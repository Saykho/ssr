const Blog = ({ posts }) => (
    <div>
        <h1>Блог</h1>
        {posts.slice(0, 10).map(post => (
            <article key={post.id}>
                <h2>{post.title}</h2>
                <img src={post.thumbnailUrl} alt={post.title} width={150} height={150} />
            </article>
        ))}
    </div>
);

export async function getServerSideProps() {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos');
    const posts = await response.json();
    return {
        props: { posts: posts.slice(0, 10) }, // ограничиваем данные на сервере
    };
}

export default Blog;