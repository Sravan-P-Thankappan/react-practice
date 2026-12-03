import Player from './Player'

const Players = ({ activePlayer }) => {
    return (
        <ol id='players' className='highlight-player'>
            <Player isActive={activePlayer === 'X'} name='Player 1' symbol='X' />
            <Player isActive={activePlayer === '0'} name='Player 2' symbol='0' />
        </ol>
    )
}

export default Players