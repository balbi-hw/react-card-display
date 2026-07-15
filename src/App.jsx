import React from "react"
import Card from "./Card"

function App() {
  const handleButtonClick = (title) => {
    alert(`${title} 카드의 버튼이 클릭되었습니다.`)
  }
  const cardsData = [
    {id: 1, title: "1번 카드", description: "vite 환경에서 작동하는 첫 카드", imageUrl: 'img/1.jpg', buttonText: "정보 보기"},
    {id: 2, title: "2번 카드", description: "vite 환경에서 작동하는 둘 카드", imageUrl: 'img/2.jpg', buttonText: "정보 보기"},
    {id: 3, title: "3번 카드", description: "vite 환경에서 작동하는 셋 카드", imageUrl: 'img/3.jpg', buttonText: "정보 보기"}
  ];

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {cardsData.map((card) => (
        <Card 
          key={card.id}
          title={card.title}
          description={card.description}
          imageUrl={card.imageUrl}
          buttonText={card.buttonText}
          onButtonClick={() => handleButtonClick(card.title)}
        />
      ))}
    </div>
  )
}

export default App
