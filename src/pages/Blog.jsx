
import { useEffect, useState } from "react";

function Blog() {

    const [posts, setPosts] = useState([]);

    useEffect(() => {

        fetch("https://guardianangelini.com/wp-json/wp/v2/posts")
            .then((response) => response.json())
            .then((data) => {
                setPosts(data);
            })
            .catch((error) => {
                console.log("Error:", error);
            });

    }, []);

    return (
        <>
            <h1>Our Blogs</h1>

            {posts.map((post) => (
                <div key={post.id}>
                    <h2
                        dangerouslySetInnerHTML={{
                            __html: post.title.rendered
                        }}
                    />

                    <div
                        dangerouslySetInnerHTML={{
                            __html: post.excerpt.rendered
                        }}
                    />
                </div>
            ))}
        </>
    );
}

export default Blog;
