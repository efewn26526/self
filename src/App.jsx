import './App.css';

const likelist = [
  { id: 1, name: "追剧", description: "喜欢小甜剧和悬疑剧", emoji: "💻" },
  { id: 2, name: "音乐", description: "听各种类型的音乐，听的比较多的是流行音乐", emoji: "🎵" },
  { id: 3, name: "阅读", description: "喜欢文艺小说和悬疑小说", emoji: "📚" },
  { id: 4, name: "打羽毛球", description: "适当的运动可以舒缓自己的压力", emoji: "🏀" },
  { id: 5, name: "旅行", description: "探索新的地方和文化", emoji: "✈️" }
];

const LikesList = () => {
  return (
    <div className="likes-container">
      <h2>我的爱好</h2>
      <div className="likes-grid">
        {likelist.map((item) => (
          <div key={item.id} className="like-item">
            <div className="like-emoji">{item.emoji}</div>
            <div className="like-content">
              <h3>{item.name}</h3>
              <p>{item.description}</p >
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Profile = () => {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Wxy的个人简介</h1>
        <p className="tagline">现场学习者</p >
      </div>
      
      <div className="profile-content">
        <div className="about-section">
          <h2>关于我</h2>
          <p>大家好，我是伍馨悦，我喜欢斗地主，喜欢睡觉，喜欢打羽毛球，更爱看小说</p >
          <p>关乎编程，我更倾向于前端，前端样式我更喜欢html和css，因为这些对我来说更轻而易举</p >
        </div>
      </div>
    </div>
  );
};
function App() {
  return (
    <div className="app">
      <main className="app-content">
        <Profile />
        <LikesList />
      </main>
    </div>
  );
}

export default App;
