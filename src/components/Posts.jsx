import { postData } from "../raw-data/post-data.js";
import { useState } from "react";
function Posts() {
const [like,setLike] = useState(postData)

const addLike = (index) => {setLike((post)=> post.map((n,i) => i === index ? {...n , likes: n.likes + 1 } : n))}
const deleteLike = (index) => { like[index].likes > 0 ? setLike((post)=> post.map((n,i) => i === index ? {...n , likes: n.likes - 1 } : n)) : null}



  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {like.map((n,index) => (
          <div class="post-item" value={n.id}>
            <div class="post-header">
              <h2>{n.title}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{n.likes}</span>
              </div>
            </div>
            <p class="post-content">{n.content}</p>
            <div class="post-actions">
              <button class="like-button" onClick={() => addLike(index)}>Like</button>
              <button class="dislike-button" onClick={() => deleteLike(index)}>Dislike</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
