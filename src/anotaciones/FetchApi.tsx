import { useEffect, useState, type FC } from "react"

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export const FetchApi : FC = () => {

    const [posts, setposts] = useState<Post[]>([])
    const [loading, setloading] = useState<boolean>(true)

    useEffect(() => {
      
        const fetchPosts = async () => {
            try{

                const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")

                const data : Post[] = await response.json()

                setposts(data);
                setloading(false)

            }catch(error){
                console.error(error)
            }
        }

        fetchPosts();

    }, [])
    
    if (loading) {
        return <div>Cargando...</div>
    }

  return (
    <>
        {
            posts.map(post => (
                <div key={post.id} className="mb-4 p-4 border rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))
        }
    </>
  )
}
