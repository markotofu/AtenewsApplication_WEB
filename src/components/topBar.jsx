function TopBar({ gameName, onGameClick }){
    return (
        <div className="top-bar"> 
          <div>maadtan/markotofu</div>
          <div onClick={onGameClick} style={{cursor: 'pointer'}} id="game-name">{gameName}</div>
          <div>Virgo</div>
        </div>
    )
}

export default TopBar